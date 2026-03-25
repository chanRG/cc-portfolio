from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    PROJECT_NAME: str = "Carla Cañete Portfolio"
    API_V1_STR: str = "/api/v1"

    BACKEND_CORS_ORIGINS: List[str] = ["http://localhost:5173", "http://localhost:3000"]

    # SMTP settings for contact form
    SMTP_HOST: str = "smtp.gmail.com"
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    EMAILS_FROM_EMAIL: str = "noreply@carlacañete.com"
    CONTACT_RECIPIENT_EMAIL: str = "carlacapecha5.0@gmail.com"

    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
