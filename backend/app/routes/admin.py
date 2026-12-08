"""Role-gated administrator endpoints for managing helplines, articles, music, users, and stats."""

import json
import re
import uuid
from datetime import date
from flask import Blueprint, g, jsonify, request

from ..analytics import compute_admin_platform_stats
from ..auth import require_admin
from ..db import execute, fetch_all, fetch_one

admin_bp = Blueprint("admin", __name__, url_prefix="/api/admin")

VALID_HELPLINE_CATEGORIES = {
    "Mental Health",
    "Emergency",
    "Ambulance",
    "Student Support",
    "Women's Support",
    "Child Support",
    "Suicide Prevention",
}

VALID_MUSIC_CATEGORIES = {
    "Peaceful Instrumental",
    "Relaxing Piano",
    "Nature Sounds",
    "Rain Sounds",
    "Ocean Waves",
    "Meditation Music",
    "Sleep Music",
    "Stress-Relief Music",
}


def _slugify(value: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    return slug or f"article-{uuid.uuid4().hex[:6]}"


@admin_bp.get("/stats")
@require_admin
def get_admin_stats():
    """Return platform-wide statistics computed via Pandas."""
    users = fetch_all("SELECT id, is_active, role FROM profiles")
    helplines = fetch_all("SELECT id, is_verified FROM helplines")
    articles = fetch_all("SELECT id, is_published FROM awareness_articles")
    tracks = fetch_all("SELECT id, is_active FROM music_tracks")
    moods = fetch_all("SELECT id, mood FROM mood_entries")
    exercises = fetch_all("SELECT id, duration_seconds FROM exercise_sessions")

    return jsonify(compute_admin_platform_stats(users, helplines, articles, tracks, moods, exercises)), 200


# ---------------- HELPLINES MANAGEMENT ----------------

@admin_bp.post("/helplines")
@require_admin
def create_helpline():
    data = request.get_json(silent=True) or {}
    required_fields = ("name", "phone_primary", "category", "location", "description", "website_url", "official_source_name", "official_source_url")
    for field in required_fields:
        if not str(data.get(field, "")).strip():
            return jsonify({"error": f"{field} is required."}), 400

    if data["category"] not in VALID_HELPLINE_CATEGORIES:
        return jsonify({"error": "Invalid helpline category."}), 400

    helpline_id = str(uuid.uuid4())
    last_verified = str(data.get("last_verified_at") or date.today().isoformat())[:10]

    execute(
        """
        INSERT INTO helplines (
            id, name, phone_primary, phone_secondary, category, location, availability,
            languages, description, website_url, official_source_name, official_source_url,
            last_verified_at, is_verified
        ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """,
        (
            helpline_id,
            data["name"].strip(),
            data["phone_primary"].strip(),
            str(data.get("phone_secondary", "")).strip(),
            data["category"].strip(),
            data["location"].strip(),
            str(data.get("availability", "24/7")).strip(),
            str(data.get("languages", "English, Hindi")).strip(),
            data["description"].strip(),
            data["website_url"].strip(),
            data["official_source_name"].strip(),
            data["official_source_url"].strip(),
            last_verified,
            bool(data.get("is_verified", True)),
        ),
    )
    created = fetch_one("SELECT * FROM helplines WHERE id = %s", (helpline_id,))
    return jsonify({"helpline": created}), 201


@admin_bp.put("/helplines/<helpline_id>")
@require_admin
def update_helpline(helpline_id: str):
    existing = fetch_one("SELECT * FROM helplines WHERE id = %s", (helpline_id,))
    if not existing:
        return jsonify({"error": "Helpline not found."}), 404

    data = request.get_json(silent=True) or {}
    category = str(data.get("category", existing["category"])).strip()
    if category not in VALID_HELPLINE_CATEGORIES:
        return jsonify({"error": "Invalid helpline category."}), 400

    execute(
        """
        UPDATE helplines SET
            name = %s,
            phone_primary = %s,
            phone_secondary = %s,
            category = %s,
            location = %s,
            availability = %s,
            languages = %s,
            description = %s,
            website_url = %s,
            official_source_name = %s,
            official_source_url = %s,
            last_verified_at = %s,
            is_verified = %s,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = %s
        """,
        (
            str(data.get("name", existing["name"])).strip(),
            str(data.get("phone_primary", existing["phone_primary"])).strip(),
            str(data.get("phone_secondary", existing.get("phone_secondary", ""))).strip(),
            category,
            str(data.get("location", existing["location"])).strip(),
            str(data.get("availability", existing["availability"])).strip(),
            str(data.get("languages", existing.get("languages", ""))).strip(),
            str(data.get("description", existing["description"])).strip(),
            str(data.get("website_url", existing["website_url"])).strip(),
            str(data.get("official_source_name", existing["official_source_name"])).strip(),
            str(data.get("official_source_url", existing["official_source_url"])).strip(),
            str(data.get("last_verified_at", existing["last_verified_at"]))[:10],
            bool(data.get("is_verified", existing["is_verified"])),
            helpline_id,
        ),
    )
    updated = fetch_one("SELECT * FROM helplines WHERE id = %s", (helpline_id,))
    return jsonify({"helpline": updated}), 200


@admin_bp.post("/helplines/<helpline_id>/verify")
@require_admin
def verify_helpline(helpline_id: str):
    existing = fetch_one("SELECT * FROM helplines WHERE id = %s", (helpline_id,))
    if not existing:
        return jsonify({"error": "Helpline not found."}), 404

    today_str = date.today().isoformat()
    execute(
        "UPDATE helplines SET is_verified = %s, last_verified_at = %s, updated_at = CURRENT_TIMESTAMP WHERE id = %s",
        (True, today_str, helpline_id),
    )
    updated = fetch_one("SELECT * FROM helplines WHERE id = %s", (helpline_id,))
    return jsonify({"helpline": updated}), 200


@admin_bp.delete("/helplines/<helpline_id>")
@require_admin
def delete_helpline(helpline_id: str):
    existing = fetch_one("SELECT id FROM helplines WHERE id = %s", (helpline_id,))
    if not existing:
        return jsonify({"error": "Helpline not found."}), 404
    execute("DELETE FROM helplines WHERE id = %s", (helpline_id,))
    return jsonify({"deleted": True, "id": helpline_id}), 200


# ---------------- AWARENESS ARTICLES MANAGEMENT ----------------

@admin_bp.get("/articles")
@require_admin
def admin_list_articles():
    rows = fetch_all("SELECT * FROM awareness_articles ORDER BY created_at DESC")
    return jsonify({"articles": rows}), 200


@admin_bp.post("/articles")
@require_admin
def create_article():
    data = request.get_json(silent=True) or {}
    for field in ("title", "category", "summary", "simple_explanation", "when_to_seek_help"):
        if not str(data.get(field, "")).strip():
            return jsonify({"error": f"{field} is required."}), 400

    article_id = str(uuid.uuid4())
    slug = _slugify(data.get("slug") or data["title"])
    if fetch_one("SELECT id FROM awareness_articles WHERE slug = %s", (slug,)):
        slug = f"{slug}-{uuid.uuid4().hex[:4]}"

    signs = data.get("common_signs") or []
    strategies = data.get("coping_strategies") or []
    resources = data.get("useful_resources") or []

    execute(
        """
        INSERT INTO awareness_articles (
            id, slug, title, category, summary, simple_explanation,
            common_signs, coping_strategies, when_to_seek_help,
            useful_resources, illustration_key, is_published
        ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """,
        (
            article_id,
            slug,
            data["title"].strip(),
            data["category"].strip(),
            data["summary"].strip(),
            data["simple_explanation"].strip(),
            json.dumps(signs),
            json.dumps(strategies),
            data["when_to_seek_help"].strip(),
            json.dumps(resources),
            str(data.get("illustration_key", "lotus")).strip(),
            bool(data.get("is_published", True)),
        ),
    )
    created = fetch_one("SELECT * FROM awareness_articles WHERE id = %s", (article_id,))
    return jsonify({"article": created}), 201


@admin_bp.delete("/articles/<article_id>")
@require_admin
def delete_article(article_id: str):
    existing = fetch_one("SELECT id FROM awareness_articles WHERE id = %s", (article_id,))
    if not existing:
        return jsonify({"error": "Article not found."}), 404
    execute("DELETE FROM awareness_articles WHERE id = %s", (article_id,))
    return jsonify({"deleted": True, "id": article_id}), 200


# ---------------- MUSIC RESOURCES MANAGEMENT ----------------

@admin_bp.get("/music")
@require_admin
def admin_list_music():
    rows = fetch_all("SELECT * FROM music_tracks ORDER BY created_at DESC")
    return jsonify({"tracks": rows}), 200


@admin_bp.post("/music")
@require_admin
def create_music_track():
    data = request.get_json(silent=True) or {}
    for field in ("title", "category", "audio_url"):
        if not str(data.get(field, "")).strip():
            return jsonify({"error": f"{field} is required."}), 400

    if data["category"] not in VALID_MUSIC_CATEGORIES:
        return jsonify({"error": "Invalid music category."}), 400

    track_id = str(uuid.uuid4())
    execute(
        """
        INSERT INTO music_tracks (
            id, title, artist, category, duration_seconds, audio_url,
            description, license_info, is_active
        ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
        """,
        (
            track_id,
            data["title"].strip(),
            str(data.get("artist", "MINDCARE Soundscape Studio")).strip(),
            data["category"].strip(),
            int(data.get("duration_seconds", 60)),
            data["audio_url"].strip(),
            str(data.get("description", "")).strip(),
            str(data.get("license_info", "Royalty-Free Audio")).strip(),
            bool(data.get("is_active", True)),
        ),
    )
    created = fetch_one("SELECT * FROM music_tracks WHERE id = %s", (track_id,))
    return jsonify({"track": created}), 201


@admin_bp.delete("/music/<track_id>")
@require_admin
def delete_music_track(track_id: str):
    existing = fetch_one("SELECT id FROM music_tracks WHERE id = %s", (track_id,))
    if not existing:
        return jsonify({"error": "Music track not found."}), 404
    execute("DELETE FROM music_tracks WHERE id = %s", (track_id,))
    return jsonify({"deleted": True, "id": track_id}), 200


# ---------------- USERS MANAGEMENT ----------------

@admin_bp.get("/users")
@require_admin
def admin_list_users():
    rows = fetch_all("SELECT id, full_name, email, role, is_active, created_at FROM profiles ORDER BY created_at DESC")
    return jsonify({"users": rows}), 200


@admin_bp.patch("/users/<user_id>")
@require_admin
def admin_update_user(user_id: str):
    existing = fetch_one("SELECT * FROM profiles WHERE id = %s", (user_id,))
    if not existing:
        return jsonify({"error": "User not found."}), 404

    data = request.get_json(silent=True) or {}
    new_role = data.get("role", existing["role"])
    new_active = data.get("is_active", existing["is_active"])

    if new_role not in ("user", "admin"):
        return jsonify({"error": "Role must be 'user' or 'admin'."}), 400

    if user_id == g.current_user["id"] and (new_role != "admin" or not new_active):
        return jsonify({"error": "You cannot demote or deactivate your own active admin account."}), 400

    execute(
        "UPDATE profiles SET role = %s, is_active = %s, updated_at = CURRENT_TIMESTAMP WHERE id = %s",
        (new_role, bool(new_active), user_id),
    )
    updated = fetch_one(
        "SELECT id, full_name, email, role, is_active, created_at FROM profiles WHERE id = %s",
        (user_id,),
    )
    return jsonify({"user": updated}), 200
