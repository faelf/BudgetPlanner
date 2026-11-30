import os
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

PROJECT_ROOT_DIR = Path(__file__).resolve().parents[2]
ENVIRONMENT_FILE_NAME = os.getenv('ENV_FILE', '.env')

SESSION_COOKIE_NAME = 'session_id'
SESSION_DURATION_DAYS = 1


class Settings(BaseSettings):
    ENVIRONMENT: str
    DATABASE_URL: str
    COOKIE_SECURE: bool = False
    API_URL: str

    model_config = SettingsConfigDict(
        env_file = PROJECT_ROOT_DIR / ENVIRONMENT_FILE_NAME,
    )

settings = Settings()
