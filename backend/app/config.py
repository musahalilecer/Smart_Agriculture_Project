import os
from dotenv import load_dotenv
from sqlalchemy.engine import URL

load_dotenv(override=True)

class Config:
    DEBUG = os.getenv("FLASK_DEBUG", "1") == "1"
    SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret")

    SQLALCHEMY_TRACK_MODIFICATIONS = False
  #  SQLALCHEMY_ENGINE_OPTIONS = {
  #      "connect_args": {"options": "-c client_encoding=UTF8"}
  #  }

    # ✅ DSN yerine parçalı URL
    SQLALCHEMY_DATABASE_URI = URL.create(
    #    drivername="postgresql+psycopg2",
        drivername="postgresql+psycopg",
        username=os.getenv("DB_USER", ""),
        password=os.getenv("DB_PASSWORD", "musaecer"),
        host=os.getenv("DB_HOST", "localhost"),
        port=int(os.getenv("DB_PORT", "5432")),
        database=os.getenv("DB_NAME", ""),
    )

    print("DB_USER:", os.getenv("DB_USER"))
    print("DB_HOST:", os.getenv("DB_HOST"))
    print("DB_PORT:", os.getenv("DB_PORT"))
    print("DB_NAME:", os.getenv("DB_NAME"))
    print("DB_PASSWORD is set?:", bool(os.getenv("DB_PASSWORD")))

    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "jwt-dev-secret")
    JWT_ACCESS_TOKEN_EXPIRES = 60 * 60