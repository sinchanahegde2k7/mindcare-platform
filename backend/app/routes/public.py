"""Public read-only API endpoints accessible without authentication."""

from datetime import date
from flask import Blueprint, jsonify, request

from ..db import fetch_all, fetch_one
from ..seed_data import DAILY_AFFIRMATIONS

public_bp = Blueprint("public", __name__, url_prefix="/api")


@public_bp.get("/health")
def health_check():
    """Health endpoint for Render and monitoring."""
    try:
        row = fetch_one("SELECT COUNT(*) AS cnt FROM helplines")
        return jsonify({"status": "ok", "service": "mindcare-api", "helplines_ready": row["cnt"]}), 200
    except Exception as exc:
        return jsonify({"status": "error", "detail": str(exc)}), 500


@public_bp.get("/helplines")
def list_helplines():
    """Search and filter verified Indian mental health helplines."""
    search = request.args.get("search", "").strip().lower()
    category = request.args.get("category", "").strip()
    location = request.args.get("location", "").strip().lower()

    rows = fetch_all("SELECT * FROM helplines ORDER BY is_verified DESC, name ASC")

    filtered = []
    for row in rows:
        if category and category.lower() != "all" and row["category"].lower() != category.lower():
            continue
        if location and location != "all" and location not in row["location"].lower():
            continue
        if search:
            haystack = " ".join(
                [
                    row.get("name", ""),
                    row.get("phone_primary", ""),
                    row.get("phone_secondary", ""),
                    row.get("category", ""),
                    row.get("location", ""),
                    row.get("description", ""),
                    row.get("official_source_name", ""),
                ]
            ).lower()
            if search not in haystack:
                continue
        filtered.append(row)

    return jsonify({"helplines": filtered, "total": len(filtered)}), 200


@public_bp.get("/articles")
def list_articles():
    """List published mental health awareness articles."""
    category = request.args.get("category", "").strip()
    search = request.args.get("search", "").strip().lower()

    rows = fetch_all(
        "SELECT * FROM awareness_articles WHERE is_published = %s ORDER BY created_at ASC",
        (True,),
    )
    filtered = []
    for row in rows:
        if category and category.lower() != "all" and row["category"].lower() != category.lower():
            continue
        if search:
            haystack = f"{row['title']} {row['summary']} {row['category']}".lower()
            if search not in haystack:
                continue
        filtered.append(row)

    return jsonify({"articles": filtered, "total": len(filtered)}), 200


@public_bp.get("/articles/<slug>")
def get_article(slug: str):
    """Fetch a single awareness article by slug."""
    row = fetch_one(
        "SELECT * FROM awareness_articles WHERE slug = %s AND is_published = %s",
        (slug, True),
    )
    if not row:
        return jsonify({"error": "Article not found."}), 404
    return jsonify({"article": row}), 200


@public_bp.get("/music")
def list_music():
    """List active relaxation music tracks with optional category/search filters."""
    category = request.args.get("category", "").strip()
    search = request.args.get("search", "").strip().lower()

    rows = fetch_all(
        "SELECT * FROM music_tracks WHERE is_active = %s ORDER BY created_at ASC",
        (True,),
    )
    filtered = []
    for row in rows:
        if category and category.lower() != "all" and row["category"].lower() != category.lower():
            continue
        if search:
            haystack = f"{row['title']} {row['artist']} {row['category']} {row['description']}".lower()
            if search not in haystack:
                continue
        filtered.append(row)

    return jsonify({"tracks": filtered, "total": len(filtered)}), 200


@public_bp.get("/affirmations/daily")
def daily_affirmation():
    """Return a deterministic daily positive affirmation plus full rotation list."""
    idx = date.today().toordinal() % len(DAILY_AFFIRMATIONS)
    return jsonify(
        {
            "today": DAILY_AFFIRMATIONS[idx],
            "affirmations": DAILY_AFFIRMATIONS,
        }
    ), 200
