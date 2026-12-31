from flask import Flask

from .config import Config
from .extensions import init_extensions
from .routes.health import health_bp


def create_app() -> Flask:
    """Create and configure the seventy5 application."""

    # Create Flask application
    app = Flask(__name__)

    # Load application configuration
    app.config.from_object(Config)

    # Initialize extensions
    init_extensions(app)

    # Register API blueprints
    app.register_blueprint(health_bp, url_prefix="/api")

    return app