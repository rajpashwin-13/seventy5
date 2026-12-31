from app import create_app


if __name__ == "__main__":
    app = create_app()

    app.run(
        host=app.config["FLASK_HOST"],
        port=app.config["FLASK_PORT"],
        debug=app.config["DEBUG"],
        load_dotenv=False,
    )