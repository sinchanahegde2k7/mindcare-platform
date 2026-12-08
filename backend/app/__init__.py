"""Flask application factory for MINDCARE REST API."""

from flask import Flask, jsonify
from flask_cors import CORS

from .config import Config
from .db import ensure_sqlite_schema_and_seed, seed_database_if_empty
from .routes.admin import admin_bp
from .routes.public import public_bp
from .routes.user import user_bp


def create_app(test_config: dict | None = None) -> Flask:
    app = Flask(__name__)
    app.config.from_object(Config)
    if test_config:
        for k, v in test_config.items():
            app.config[k] = v
            if hasattr(Config, k):
                setattr(Config, k, v)

    CORS(
        app,
        resources={r"/api/*": {"origins": Config.CORS_ORIGINS}},
        supports_credentials=True,
        allow_headers=["Content-Type", "Authorization"],
        methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    )

    with app.app_context():
        if Config.LOCAL_SQLITE_FALLBACK or not Config.DATABASE_URL:
            ensure_sqlite_schema_and_seed()
        else:
            try:
                seed_database_if_empty()
            except Exception:
                # Schema may not be applied yet on first boot; /api/health will report status.
                pass

    app.register_blueprint(public_bp)
    app.register_blueprint(user_bp)
    app.register_blueprint(admin_bp)

    @app.errorhandler(404)
    def handle_404(_err):
        return jsonify({"error": "Endpoint not found."}), 404

    @app.errorhandler(500)
    def handle_500(_err):
        return jsonify({"error": "Internal server error."}), 500

    return app
