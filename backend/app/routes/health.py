from flask import Blueprint, current_app, jsonify
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from ..extensions import db


health_bp = Blueprint("health", __name__)


@health_bp.get("/health")
def health_check():
    """Check application and database availability."""

    try:
        with db.engine.connect() as conn:
            db_ok = conn.scalar(text("SELECT 1")) == 1

    except SQLAlchemyError as exc:
        current_app.logger.warning(
            "Database health check failed (%s)",
            type(exc).__name__
        )
        db_ok = False

    if db_ok:
        response = jsonify(
            status="ok",
            database="up"
        )
    else:
        response = jsonify(
            status="unavailable",
            database="down"
        )
        response.status_code = 503

    response.headers["Cache-Control"] = "no-store"

    return response