from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    HOST: str = "0.0.0.0"
    PORT: int = 8000
    DEBUG: bool = True

    # database (sau này dùng)
    DATABASE_URL: str = "sqlite:///./test.db"

    # jwt (sau này dùng)
    SECRET_KEY: str = "supersecret"
    ALGORITHM: str = "HS256"

    class Config:
        env_file = ".env"


settings = Settings()