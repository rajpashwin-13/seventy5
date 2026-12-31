import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy.engine import URL

# Project root directory
PROJECT_ROOT = Path(__file__).resolve().parents[2]

# Load environment variables
load_dotenv(
    override=False,
    interpolate=False
)


def required(name: str) -> str:
    """Retrieve a required environment variable."""

    value = os.getenv(name)

    if not value or not value.strip():
        raise RuntimeError(f"Missing setting: {name}")

    return value


def port(name: str) -> int:
    """Validate and return a network port."""

    value = required(name)

    if not value.isdecimal() or not 1 <= int(value) <= 65535:
        raise RuntimeError(
            f"{name} must be a port from 1 to 65535"
        )

    return int(value)


class Config:
    """Central configuration for seventy5."""

    # Application
    APP_NAME = required("APP_NAME")
    APP_ENV = required("APP_ENV")

    # Security
    SECRET_KEY = required("SECRET_KEY")
    DEBUG = False

    # Flask server
    FLASK_HOST = required("FLASK_HOST")
    FLASK_PORT = port("FLASK_PORT")

    # MySQL database
    DB_HOST = required("DB_HOST")
    DB_PORT = port("DB_PORT")
    DB_NAME = required("DB_NAME")
    DB_USER = required("DB_USER")
    DB_PASSWORD = required("DB_PASSWORD")

        # SQLAlchemy database connection
    SQLALCHEMY_DATABASE_URI = URL.create(
        drivername="mysql+pymysql",
        username=DB_USER,
        password=DB_PASSWORD,
        host=DB_HOST,
        port=DB_PORT,
        database=DB_NAME,
        query={"charset": "utf8mb4"},
    )

    # Database engine configuration
    SQLALCHEMY_ENGINE_OPTIONS = {
        "pool_pre_ping": True,
        "connect_args": {
            "connect_timeout": 5,
        },
    }