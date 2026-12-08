"""Comprehensive pytest suite for MINDCARE Flask REST API, auth, analytics, and admin RBAC."""

import os
import sys
import tempfile
import time
import uuid

import jwt
import pytest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

TEST_JWT_SECRET = "test-super-secret-jwt-key-for-mindcare-ci"


def make_jwt(user_id: str, email: str, full_name: str = "Test User") -> str:
    now = int(time.time())
    payload = {
        "sub": user_id,
        "email": email,
        "aud": "authenticated",
        "iat": now,
        "exp": now + 3600,
        "user_metadata": {"full_name": full_name},
    }
    return jwt.encode(payload, TEST_JWT_SECRET, algorithm="HS256")


@pytest.fixture()
def client():
    fd, db_path = tempfile.mkstemp(suffix=".db")
    os.close(fd)

    from app import create_app
    from app.db import execute

    app = create_app(
        {
            "TESTING": True,
            "LOCAL_SQLITE_FALLBACK": True,
            "DATABASE_URL": "",
            "SQLITE_PATH": db_path,
            "SUPABASE_JWT_SECRET": TEST_JWT_SECRET,
        }
    )

    with app.test_client() as test_client:
        yield test_client, execute

    if os.path.exists(db_path):
        os.remove(db_path)


def test_public_endpoints_seeded_data(client):
    test_client, _ = client

    res = test_client.get("/api/health")
    assert res.status_code == 200
    assert res.get_json()["helplines_ready"] == 14

    h_res = test_client.get("/api/helplines?search=Tele-MANAS")
    assert h_res.status_code == 200
    helplines = h_res.get_json()["helplines"]
    assert len(helplines) == 1
    assert helplines[0]["phone_primary"] == "14416"
    assert helplines[0]["last_verified_at"] == "2026-12-08"

    cat_res = test_client.get("/api/helplines?category=Women%27s+Support")
    assert cat_res.status_code == 200
    assert cat_res.get_json()["total"] >= 3

    a_res = test_client.get("/api/articles")
    assert a_res.status_code == 200
    assert a_res.get_json()["total"] == 11

    single_art = test_client.get("/api/articles/anxiety-and-stress")
    assert single_art.status_code == 200
    assert single_art.get_json()["article"]["title"] == "Anxiety and Stress"

    m_res = test_client.get("/api/music")
    assert m_res.status_code == 200
    assert m_res.get_json()["total"] == 8

    aff_res = test_client.get("/api/affirmations/daily")
    assert aff_res.status_code == 200
    assert len(aff_res.get_json()["affirmations"]) >= 5


def test_auth_protection_and_user_isolation(client):
    test_client, _ = client

    assert test_client.get("/api/moods").status_code == 401
    assert test_client.get("/api/admin/stats").status_code == 401

    uid_a = str(uuid.uuid4())
    uid_b = str(uuid.uuid4())
    token_a = make_jwt(uid_a, "alice@example.com", "Alice")
    token_b = make_jwt(uid_b, "bob@example.com", "Bob")

    me_res = test_client.get("/api/auth/me", headers={"Authorization": f"Bearer {token_a}"})
    assert me_res.status_code == 200
    assert me_res.get_json()["user"]["role"] == "user"

    # Regular user cannot access admin routes
    assert (
        test_client.get("/api/admin/stats", headers={"Authorization": f"Bearer {token_a}"}).status_code
        == 403
    )

    # Alice creates a private mood entry
    create_res = test_client.post(
        "/api/moods",
        json={
            "mood": "Relaxed",
            "intensity": 4,
            "journal_text": "Felt calm after evening walk.",
            "reflection": "Grateful for quiet time.",
        },
        headers={"Authorization": f"Bearer {token_a}"},
    )
    assert create_res.status_code == 201
    entry_id = create_res.get_json()["entry"]["id"]

    # Bob cannot see or delete Alice's entry
    bob_list = test_client.get("/api/moods", headers={"Authorization": f"Bearer {token_b}"})
    assert bob_list.status_code == 200
    assert bob_list.get_json()["total"] == 0

    bob_del = test_client.delete(
        f"/api/moods/{entry_id}",
        headers={"Authorization": f"Bearer {token_b}"},
    )
    assert bob_del.status_code == 404


def test_mood_analytics_crisis_notice_and_exercises(client):
    test_client, _ = client
    uid = str(uuid.uuid4())
    token = make_jwt(uid, "priya@example.com", "Priya")
    headers = {"Authorization": f"Bearer {token}"}

    # Log 2 moods including one with distress phrase
    r1 = test_client.post(
        "/api/moods",
        json={"mood": "Happy", "intensity": 5, "journal_text": "Good study session."},
        headers=headers,
    )
    assert r1.status_code == 201
    assert r1.get_json()["crisis_support_notice"] is None

    r2 = test_client.post(
        "/api/moods",
        json={"mood": "Anxious", "intensity": 4, "journal_text": "Having thoughts of self-harm."},
        headers=headers,
    )
    assert r2.status_code == 201
    notice = r2.get_json()["crisis_support_notice"]
    assert notice is not None and notice["triggered"] is True
    assert any(c["number"] == "14416" for c in notice["contacts"])

    # Analytics computed via Pandas & NumPy
    ana = test_client.get("/api/moods/analytics", headers=headers)
    assert ana.status_code == 200
    data = ana.get_json()
    assert data["total_entries"] == 2
    assert len(data["weekly_chart"]) == 7
    assert len(data["monthly_chart"]) == 30
    assert len(data["mood_distribution"]) == 8

    # Exercise progress + favorites + dashboard
    ex = test_client.post(
        "/api/exercises/progress",
        json={"exercise_type": "4-7-8 Breathing Technique", "duration_seconds": 240},
        headers=headers,
    )
    assert ex.status_code == 201

    helpline_id = test_client.get("/api/helplines").get_json()["helplines"][0]["id"]
    fav = test_client.post(
        "/api/favorites",
        json={"item_type": "helpline", "item_id": helpline_id},
        headers=headers,
    )
    assert fav.status_code == 201

    dash = test_client.get("/api/auth/dashboard", headers=headers)
    assert dash.status_code == 200
    assert dash.get_json()["exercise_summary"]["total_sessions"] == 1
    assert len(dash.get_json()["favorites"]["helplines"]) == 1


def test_admin_rbac_and_crud(client):
    test_client, execute = client
    admin_id = str(uuid.uuid4())
    admin_token = make_jwt(admin_id, "admin@mindcare.org", "Admin User")
    headers = {"Authorization": f"Bearer {admin_token}"}

    # Sync profile then promote to admin in DB
    test_client.get("/api/auth/me", headers=headers)
    execute("UPDATE profiles SET role = 'admin' WHERE id = %s", (admin_id,))

    stats = test_client.get("/api/admin/stats", headers=headers)
    assert stats.status_code == 200
    assert stats.get_json()["totals"]["helplines"] == 14

    # Add, verify, edit, delete helpline
    add_h = test_client.post(
        "/api/admin/helplines",
        json={
            "name": "Test State Helpline",
            "phone_primary": "1800-000-1111",
            "category": "Mental Health",
            "location": "Karnataka",
            "description": "Verified test support line.",
            "website_url": "https://example.gov.in",
            "official_source_name": "State Health Dept",
            "official_source_url": "https://example.gov.in",
        },
        headers=headers,
    )
    assert add_h.status_code == 201
    hid = add_h.get_json()["helpline"]["id"]

    assert test_client.post(f"/api/admin/helplines/{hid}/verify", json={}, headers=headers).status_code == 200
    assert test_client.delete(f"/api/admin/helplines/{hid}", headers=headers).status_code == 200

    # Add and delete article
    add_a = test_client.post(
        "/api/admin/articles",
        json={
            "title": "Digital Wellbeing",
            "category": "Lifestyle",
            "summary": "Managing screen fatigue.",
            "simple_explanation": "Taking intentional breaks restores focus.",
            "when_to_seek_help": "If screen habits disrupt sleep persistently.",
        },
        headers=headers,
    )
    assert add_a.status_code == 201
    aid = add_a.get_json()["article"]["id"]
    assert test_client.delete(f"/api/admin/articles/{aid}", headers=headers).status_code == 200

    # Self-demotion prevented
    demote = test_client.patch(
        f"/api/admin/users/{admin_id}",
        json={"role": "user"},
        headers=headers,
    )
    assert demote.status_code == 400
