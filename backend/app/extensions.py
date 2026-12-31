from flask_migrate import Migrate
from flask_sqlalchemy import SQLAlchemy


# Database extension
db = SQLAlchemy()

# Database migration extension
migrate = Migrate()


def init_extensions(app):
    """Initialize Flask extensions."""

    db.init_app(app)
    migrate.init_app(app, db)