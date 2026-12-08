"""Supabase Auth JWT verification and role-based access control decorators."""

from functools import wraps
import jwt
from jwt import PyJWKClient
from flask import g, jsonify, request

from .config import Config
from .db import execute, fetch_one

_jwks_client = None


def _get_jwks_client():
    global _jwks_client
    if _jwks_client is None and Config.SUPABASE_URL:
        jwks_url = f"{Config.SUPABASE_URL}/auth/v1/.well-known/jwks.json"
        _jwks_client = PyJWKClient(jwks_url, cache_keys=True)
    return _jwks_client


def decode_supabase_jwt(token: str) -> dict:
    """Verify and decode a Supabase JWT using either HS256 secret or JWKS public keys."""
    header = jwt.get_unverified_header(token)
    alg = header.get("alg", "HS256")

    if alg.startswith("HS"):
        if not Config.SUPABASE_JWT_SECRET:
            raise ValueError("SUPABASE_JWT_SECRET is not configured on the server.")
        return jwt.decode(
            token,
            Config.SUPABASE_JWT_SECRET,
            algorithms=[alg],
            audience="authenticated",
        )

    client = _get_jwks_client()
    if client is None:
        raise ValueError("SUPABASE_URL is not configured for JWKS verification.")
    signing_key = client.get_signing_key_from_jwt(token)
    return jwt.decode(
        token,
        signing_key.key,
        algorithms=[alg],
        audience="authenticated",
    )


def _sync_or_load_profile(payload: dict) -> dict | None:
    user_id = payload.get("sub")
    email = payload.get("email", "")
    user_meta = payload.get("user_metadata") or {}
    full_name = user_meta.get("full_name") or (email.split("@")[0] if email else "MindCare Member")

    if not user_id:
        return None

    profile = fetch_one("SELECT * FROM profiles WHERE id = %s", (user_id,))
    if profile is None and email:
        execute(
            """
            INSERT INTO profiles (id, full_name, email, role, is_active)
            VALUES (%s, %s, %s, 'user', %s)
            ON CONFLICT (id) DO NOTHING
            """,
            (user_id, full_name, email, True),
        )
        profile = fetch_one("SELECT * FROM profiles WHERE id = %s", (user_id,))
    return profile


def _extract_bearer_token() -> str | None:
    auth_header = request.headers.get("Authorization", "")
    if auth_header.startswith("Bearer "):
        return auth_header[7:].strip()
    return None


def require_auth(fn):
    """Require a valid Supabase JWT and active user profile."""

    @wraps(fn)
    def wrapper(*args, **kwargs):
        token = _extract_bearer_token()
        if not token:
            return jsonify({"error": "Authentication required. Missing Bearer token."}), 401

        try:
            payload = decode_supabase_jwt(token)
        except jwt.ExpiredSignatureError:
            return jsonify({"error": "Your session has expired. Please sign in again."}), 401
        except Exception as exc:
            return jsonify({"error": f"Invalid authentication token: {str(exc)}"}), 401

        profile = _sync_or_load_profile(payload)
        if profile is None:
            return jsonify({"error": "User profile not found."}), 401
        if not profile.get("is_active", True):
            return jsonify({"error": "This account has been deactivated."}), 403

        g.current_user = profile
        g.jwt_payload = payload
        return fn(*args, **kwargs)

    return wrapper


def require_admin(fn):
    """Require an authenticated user with admin role."""

    @wraps(fn)
    @require_auth
    def wrapper(*args, **kwargs):
        if g.current_user.get("role") != "admin":
            return jsonify({"error": "Administrator privileges are required for this action."}), 403
        return fn(*args, **kwargs)

    return wrapper
