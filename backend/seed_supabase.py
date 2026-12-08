"""Standalone script to seed the Supabase PostgreSQL database from Python."""

from app import create_app
from app.db import seed_database_if_empty

if __name__ == "__main__":
    app = create_app()
    with app.app_context():
        seed_database_if_empty()
        print("MINDCARE database seed completed successfully.")
