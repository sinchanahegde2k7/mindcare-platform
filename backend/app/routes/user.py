"""Protected endpoints for authenticated users (dashboard, mood tracker, exercises, favorites)."""

import uuid
from datetime import date
from flask import Blueprint, g, jsonify, request

from ..analytics import ALL_MOODS, compute_mood_analytics
from ..auth import require_auth
from ..db import execute, fetch_all, fetch_one

user_bp = Blueprint("user", __name__, url_prefix="/api")

DISTRESS_KEYWORDS = (
    "suicide",
    "kill myself",
    "end my life",
    "self-harm",
    "self harm",
    "hurt myself",
    "want to die",
)

STATIC_CRISIS_NOTICE = {
    "triggered": True,
    "message": (
        "It sounds like you may be going through a very difficult moment. "
        "Please reach out right now to trained human support—you do not have to carry this alone."
    ),
    "contacts": [
        {"name": "Tele-MANAS (24/7 Free Mental Health Helpline)", "number": "14416"},
        {"name": "Emergency Assistance (India)", "number": "112"},
    ],
}


@user_bp.get("/auth/me")
@require_auth
def get_me():
    """Return the authenticated user's profile."""
    return jsonify({"user": g.current_user}), 200


@user_bp.put("/auth/me")
@require_auth
def update_me():
    """Update authenticated user's display name."""
    data = request.get_json(silent=True) or {}
    full_name = str(data.get("full_name", "")).strip()
    if len(full_name) < 2 or len(full_name) > 80:
        return jsonify({"error": "Full name must be between 2 and 80 characters."}), 400

    execute(
        "UPDATE profiles SET full_name = %s, updated_at = CURRENT_TIMESTAMP WHERE id = %s",
        (full_name, g.current_user["id"]),
    )
    updated = fetch_one("SELECT * FROM profiles WHERE id = %s", (g.current_user["id"],))
    return jsonify({"user": updated}), 200


@user_bp.get("/auth/dashboard")
@require_auth
def get_dashboard():
    """Return aggregated personal dashboard data (moods, exercises, saved favorites)."""
    uid = g.current_user["id"]
    moods = fetch_all(
        "SELECT * FROM mood_entries WHERE user_id = %s ORDER BY entry_date DESC, created_at DESC LIMIT 20",
        (uid,),
    )
    analytics = compute_mood_analytics(
        fetch_all("SELECT * FROM mood_entries WHERE user_id = %s ORDER BY entry_date ASC", (uid,))
    )
    exercises = fetch_all(
        "SELECT * FROM exercise_sessions WHERE user_id = %s ORDER BY completed_at DESC LIMIT 20",
        (uid,),
    )
    favorites_raw = fetch_all(
        "SELECT * FROM user_favorites WHERE user_id = %s ORDER BY created_at DESC",
        (uid,),
    )

    fav_helplines, fav_articles, fav_music = [], [], []
    for fav in favorites_raw:
        item_id = fav["item_id"]
        if fav["item_type"] == "helpline":
            row = fetch_one("SELECT * FROM helplines WHERE id = %s", (item_id,))
            if row:
                fav_helplines.append(row)
        elif fav["item_type"] == "article":
            row = fetch_one("SELECT * FROM awareness_articles WHERE id = %s", (item_id,))
            if row:
                fav_articles.append(row)
        elif fav["item_type"] == "music":
            row = fetch_one("SELECT * FROM music_tracks WHERE id = %s", (item_id,))
            if row:
                fav_music.append(row)

    total_exercise_seconds = sum(int(e.get("duration_seconds", 0)) for e in exercises)

    return jsonify(
        {
            "user": g.current_user,
            "recent_moods": moods,
            "mood_analytics": analytics,
            "exercise_summary": {
                "total_sessions": len(exercises),
                "total_minutes": round(total_exercise_seconds / 60.0, 1),
                "recent_sessions": exercises[:8],
            },
            "favorites": {
                "helplines": fav_helplines,
                "articles": fav_articles,
                "music": fav_music,
                "raw": favorites_raw,
            },
        }
    ), 200


@user_bp.get("/moods")
@require_auth
def list_moods():
    """Fetch the authenticated user's private mood and journal entries."""
    uid = g.current_user["id"]
    rows = fetch_all(
        "SELECT * FROM mood_entries WHERE user_id = %s ORDER BY entry_date DESC, created_at DESC",
        (uid,),
    )
    return jsonify({"entries": rows, "total": len(rows)}), 200


@user_bp.post("/moods")
@require_auth
def create_mood():
    """Save a private mood check-in and journal reflection."""
    data = request.get_json(silent=True) or {}
    mood = str(data.get("mood", "")).strip()
    if mood not in ALL_MOODS:
        return jsonify({"error": f"Mood must be one of: {', '.join(ALL_MOODS)}"}), 400

    try:
        intensity = int(data.get("intensity", 3))
    except (TypeError, ValueError):
        return jsonify({"error": "Intensity must be an integer between 1 and 5."}), 400

    if intensity < 1 or intensity > 5:
        return jsonify({"error": "Intensity must be between 1 and 5."}), 400

    journal_text = str(data.get("journal_text", "")).strip()[:4000]
    reflection = str(data.get("reflection", "")).strip()[:2000]
    affirmation = str(data.get("affirmation", "")).strip()[:500]
    entry_date_raw = str(data.get("entry_date", date.today().isoformat())).strip()[:10]

    try:
        date.fromisoformat(entry_date_raw)
    except ValueError:
        return jsonify({"error": "Invalid entry_date format. Expected YYYY-MM-DD."}), 400

    entry_id = str(uuid.uuid4())
    uid = g.current_user["id"]

    execute(
        """
        INSERT INTO mood_entries (
            id, user_id, mood, intensity, journal_text, reflection, affirmation, entry_date
        ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
        """,
        (entry_id, uid, mood, intensity, journal_text, reflection, affirmation, entry_date_raw),
    )
    created = fetch_one("SELECT * FROM mood_entries WHERE id = %s", (entry_id,))

    combined_text = f"{journal_text} {reflection}".lower()
    crisis_notice = None
    if any(term in combined_text for term in DISTRESS_KEYWORDS):
        crisis_notice = STATIC_CRISIS_NOTICE

    return jsonify({"entry": created, "crisis_support_notice": crisis_notice}), 201


@user_bp.delete("/moods/<entry_id>")
@require_auth
def delete_mood(entry_id: str):
    """Delete a private mood entry belonging to the authenticated user."""
    uid = g.current_user["id"]
    row = fetch_one(
        "SELECT id FROM mood_entries WHERE id = %s AND user_id = %s",
        (entry_id, uid),
    )
    if not row:
        return jsonify({"error": "Mood entry not found."}), 404

    execute("DELETE FROM mood_entries WHERE id = %s AND user_id = %s", (entry_id, uid))
    return jsonify({"deleted": True, "id": entry_id}), 200


@user_bp.get("/moods/analytics")
@require_auth
def mood_analytics():
    """Return weekly, monthly, and distribution charts computed with Pandas & NumPy."""
    uid = g.current_user["id"]
    rows = fetch_all(
        "SELECT * FROM mood_entries WHERE user_id = %s ORDER BY entry_date ASC",
        (uid,),
    )
    return jsonify(compute_mood_analytics(rows)), 200


@user_bp.get("/exercises/progress")
@require_auth
def get_exercise_progress():
    """Return completed wellness exercise sessions for the current user."""
    uid = g.current_user["id"]
    sessions = fetch_all(
        "SELECT * FROM exercise_sessions WHERE user_id = %s ORDER BY completed_at DESC",
        (uid,),
    )
    total_seconds = sum(int(s.get("duration_seconds", 0)) for s in sessions)
    return jsonify(
        {
            "sessions": sessions,
            "total_sessions": len(sessions),
            "total_minutes": round(total_seconds / 60.0, 1),
        }
    ), 200


@user_bp.post("/exercises/progress")
@require_auth
def log_exercise_progress():
    """Record a completed wellness exercise session."""
    data = request.get_json(silent=True) or {}
    exercise_type = str(data.get("exercise_type", "")).strip()
    if not exercise_type:
        return jsonify({"error": "exercise_type is required."}), 400

    try:
        duration_seconds = int(data.get("duration_seconds", 60))
    except (TypeError, ValueError):
        return jsonify({"error": "duration_seconds must be an integer."}), 400

    if duration_seconds < 5 or duration_seconds > 7200:
        return jsonify({"error": "duration_seconds must be between 5 and 7200 seconds."}), 400

    session_id = str(uuid.uuid4())
    uid = g.current_user["id"]
    execute(
        """
        INSERT INTO exercise_sessions (id, user_id, exercise_type, duration_seconds)
        VALUES (%s, %s, %s, %s)
        """,
        (session_id, uid, exercise_type[:100], duration_seconds),
    )
    created = fetch_one("SELECT * FROM exercise_sessions WHERE id = %s", (session_id,))
    return jsonify({"session": created}), 201


@user_bp.get("/favorites")
@require_auth
def list_favorites():
    """List saved favorites for the authenticated user."""
    uid = g.current_user["id"]
    rows = fetch_all("SELECT * FROM user_favorites WHERE user_id = %s", (uid,))
    return jsonify({"favorites": rows}), 200


@user_bp.post("/favorites")
@require_auth
def add_favorite():
    """Save a helpline, awareness article, or music track to user favorites."""
    data = request.get_json(silent=True) or {}
    item_type = str(data.get("item_type", "")).strip()
    item_id = str(data.get("item_id", "")).strip()

    if item_type not in ("helpline", "article", "music"):
        return jsonify({"error": "item_type must be 'helpline', 'article', or 'music'."}), 400
    if not item_id:
        return jsonify({"error": "item_id is required."}), 400

    uid = g.current_user["id"]
    existing = fetch_one(
        "SELECT * FROM user_favorites WHERE user_id = %s AND item_type = %s AND item_id = %s",
        (uid, item_type, item_id),
    )
    if existing:
        return jsonify({"favorite": existing, "already_saved": True}), 200

    fav_id = str(uuid.uuid4())
    execute(
        "INSERT INTO user_favorites (id, user_id, item_type, item_id) VALUES (%s, %s, %s, %s)",
        (fav_id, uid, item_type, item_id),
    )
    created = fetch_one("SELECT * FROM user_favorites WHERE id = %s", (fav_id,))
    return jsonify({"favorite": created, "already_saved": False}), 201


@user_bp.delete("/favorites/<item_type>/<item_id>")
@require_auth
def remove_favorite(item_type: str, item_id: str):
    """Remove an item from user favorites."""
    if item_type not in ("helpline", "article", "music"):
        return jsonify({"error": "Invalid item_type."}), 400
    uid = g.current_user["id"]
    execute(
        "DELETE FROM user_favorites WHERE user_id = %s AND item_type = %s AND item_id = %s",
        (uid, item_type, item_id),
    )
    return jsonify({"removed": True}), 200
