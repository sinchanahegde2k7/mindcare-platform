"""Database connection and query helpers for Supabase PostgreSQL (with SQLite test fallback)."""

import json
import sqlite3
import uuid
from contextlib import contextmanager
from datetime import date, datetime

import psycopg2
import psycopg2.extras
import psycopg2.pool

from .config import Config
from .seed_data import AWARENESS_ARTICLES_SEED, HELPLINES_SEED, MUSIC_TRACKS_SEED

_pg_pool = None


def _is_sqlite_mode() -> bool:
    return Config.LOCAL_SQLITE_FALLBACK or not Config.DATABASE_URL


def _get_pg_pool():
    global _pg_pool
    if _pg_pool is None:
        dsn = Config.DATABASE_URL
        if "sslmode=" not in dsn and "localhost" not in dsn and "127.0.0.1" not in dsn:
            sep = "&" if "?" in dsn else "?"
            dsn = f"{dsn}{sep}sslmode=require"
        _pg_pool = psycopg2.pool.ThreadedConnectionPool(minconn=1, maxconn=10, dsn=dsn)
    return _pg_pool


@contextmanager
def get_cursor(commit: bool = False):
    """Yield a dict-like cursor for either Supabase PostgreSQL or SQLite fallback."""
    if _is_sqlite_mode():
        conn = sqlite3.connect(Config.SQLITE_PATH)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys = ON;")
        cur = conn.cursor()
        try:
            yield _SqliteCursorWrapper(cur)
            if commit:
                conn.commit()
        except Exception:
            conn.rollback()
            raise
        finally:
            cur.close()
            conn.close()
    else:
        pool = _get_pg_pool()
        conn = pool.getconn()
        cur = conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor)
        try:
            yield cur
            if commit:
                conn.commit()
        except Exception:
            conn.rollback()
            raise
        finally:
            cur.close()
            pool.putconn(conn)


class _SqliteCursorWrapper:
    """Thin adapter converting %s placeholders to ? for local SQLite test mode."""

    def __init__(self, cursor):
        self._cur = cursor

    def execute(self, query: str, params=None):
        sql = query.replace("%s", "?")
        if params is None:
            return self._cur.execute(sql)
        normalized = [
            json.dumps(p) if isinstance(p, (list, dict)) else p for p in params
        ]
        return self._cur.execute(sql, normalized)

    def fetchone(self):
        row = self._cur.fetchone()
        return dict(row) if row is not None else None

    def fetchall(self):
        return [dict(r) for r in self._cur.fetchall()]

    @property
    def rowcount(self):
        return self._cur.rowcount


def serialize_row(row: dict | None) -> dict | None:
    """Convert date/datetime/UUID/JSON fields into clean JSON-serializable Python types."""
    if row is None:
        return None
    out = {}
    for key, val in row.items():
        if isinstance(val, uuid.UUID):
            out[key] = str(val)
        elif isinstance(val, (datetime, date)):
            out[key] = val.isoformat()
        elif key in ("common_signs", "coping_strategies", "useful_resources") and isinstance(val, str):
            try:
                out[key] = json.loads(val)
            except json.JSONDecodeError:
                out[key] = []
        elif key in ("is_verified", "is_published", "is_active") and isinstance(val, int):
            out[key] = bool(val)
        else:
            out[key] = val
    return out


def fetch_all(query: str, params=None) -> list[dict]:
    with get_cursor(commit=False) as cur:
        cur.execute(query, params)
        return [serialize_row(dict(r)) for r in cur.fetchall()]


def fetch_one(query: str, params=None) -> dict | None:
    with get_cursor(commit=False) as cur:
        cur.execute(query, params)
        row = cur.fetchone()
        return serialize_row(dict(row)) if row is not None else None


def execute(query: str, params=None, returning: bool = False):
    with get_cursor(commit=True) as cur:
        cur.execute(query, params)
        if returning:
            row = cur.fetchone()
            return serialize_row(dict(row)) if row is not None else None
        return cur.rowcount


def ensure_sqlite_schema_and_seed():
    """Create tables in SQLite fallback mode and seed initial verified data when empty."""
    if not _is_sqlite_mode():
        return

    ddl = """
    CREATE TABLE IF NOT EXISTS profiles (
        id TEXT PRIMARY KEY,
        full_name TEXT NOT NULL DEFAULT '',
        email TEXT NOT NULL UNIQUE,
        role TEXT NOT NULL DEFAULT 'user',
        is_active INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS helplines (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        phone_primary TEXT NOT NULL,
        phone_secondary TEXT DEFAULT '',
        category TEXT NOT NULL,
        location TEXT NOT NULL,
        availability TEXT NOT NULL,
        languages TEXT NOT NULL,
        description TEXT NOT NULL,
        website_url TEXT NOT NULL,
        official_source_name TEXT NOT NULL,
        official_source_url TEXT NOT NULL,
        last_verified_at TEXT NOT NULL,
        is_verified INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS awareness_articles (
        id TEXT PRIMARY KEY,
        slug TEXT NOT NULL UNIQUE,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        summary TEXT NOT NULL,
        simple_explanation TEXT NOT NULL,
        common_signs TEXT NOT NULL DEFAULT '[]',
        coping_strategies TEXT NOT NULL DEFAULT '[]',
        when_to_seek_help TEXT NOT NULL,
        useful_resources TEXT NOT NULL DEFAULT '[]',
        illustration_key TEXT NOT NULL DEFAULT 'mind',
        is_published INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS music_tracks (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        artist TEXT NOT NULL,
        category TEXT NOT NULL,
        duration_seconds INTEGER NOT NULL DEFAULT 24,
        audio_url TEXT NOT NULL,
        description TEXT NOT NULL DEFAULT '',
        license_info TEXT NOT NULL,
        is_active INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS mood_entries (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
        mood TEXT NOT NULL,
        intensity INTEGER NOT NULL DEFAULT 3,
        journal_text TEXT NOT NULL DEFAULT '',
        reflection TEXT NOT NULL DEFAULT '',
        affirmation TEXT NOT NULL DEFAULT '',
        entry_date TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS exercise_sessions (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
        exercise_type TEXT NOT NULL,
        duration_seconds INTEGER NOT NULL DEFAULT 60,
        completed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS user_favorites (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
        item_type TEXT NOT NULL,
        item_id TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(user_id, item_type, item_id)
    );
    """
    conn = sqlite3.connect(Config.SQLITE_PATH)
    conn.executescript(ddl)
    conn.commit()
    conn.close()
    seed_database_if_empty()


def seed_database_if_empty():
    """Populate verified helplines, awareness articles, and music tracks if tables are empty."""
    h_count = fetch_one("SELECT COUNT(*) AS cnt FROM helplines")["cnt"]
    if h_count == 0:
        for item in HELPLINES_SEED:
            execute(
                """
                INSERT INTO helplines (
                    id, name, phone_primary, phone_secondary, category, location,
                    availability, languages, description, website_url,
                    official_source_name, official_source_url, last_verified_at, is_verified
                ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                """,
                (
                    str(uuid.uuid4()),
                    item["name"],
                    item["phone_primary"],
                    item["phone_secondary"],
                    item["category"],
                    item["location"],
                    item["availability"],
                    item["languages"],
                    item["description"],
                    item["website_url"],
                    item["official_source_name"],
                    item["official_source_url"],
                    item["last_verified_at"],
                    item["is_verified"],
                ),
            )

    a_count = fetch_one("SELECT COUNT(*) AS cnt FROM awareness_articles")["cnt"]
    if a_count == 0:
        for art in AWARENESS_ARTICLES_SEED:
            execute(
                """
                INSERT INTO awareness_articles (
                    id, slug, title, category, summary, simple_explanation,
                    common_signs, coping_strategies, when_to_seek_help,
                    useful_resources, illustration_key, is_published
                ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                """,
                (
                    str(uuid.uuid4()),
                    art["slug"],
                    art["title"],
                    art["category"],
                    art["summary"],
                    art["simple_explanation"],
                    json.dumps(art["common_signs"]),
                    json.dumps(art["coping_strategies"]),
                    art["when_to_seek_help"],
                    json.dumps(art["useful_resources"]),
                    art["illustration_key"],
                    True,
                ),
            )

    m_count = fetch_one("SELECT COUNT(*) AS cnt FROM music_tracks")["cnt"]
    if m_count == 0:
        for track in MUSIC_TRACKS_SEED:
            execute(
                """
                INSERT INTO music_tracks (
                    id, title, artist, category, duration_seconds, audio_url,
                    description, license_info, is_active
                ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
                """,
                (
                    str(uuid.uuid4()),
                    track["title"],
                    track["artist"],
                    track["category"],
                    track["duration_seconds"],
                    track["audio_url"],
                    track["description"],
                    track["license_info"],
                    track["is_active"],
                ),
            )
