import aiosmtplib
from email.message import EmailMessage
from app.core.settings import settings


async def send_contact_email(name: str, email: str, subject: str, message: str) -> bool:
    """Send contact form email to the configured recipient."""
    if not settings.SMTP_USER or not settings.SMTP_PASSWORD:
        # In dev mode without SMTP config, just log
        print(f"[DEV] Contact form: {name} ({email}) - {subject}: {message}")
        return True

    msg = EmailMessage()
    msg["From"] = settings.EMAILS_FROM_EMAIL
    msg["To"] = settings.CONTACT_RECIPIENT_EMAIL
    msg["Subject"] = f"Portfolio Contact: {subject}"
    msg.set_content(
        f"Nuevo mensaje desde el portfolio:\n\n"
        f"Nombre: {name}\n"
        f"Email: {email}\n"
        f"Asunto: {subject}\n\n"
        f"Mensaje:\n{message}"
    )

    try:
        await aiosmtplib.send(
            msg,
            hostname=settings.SMTP_HOST,
            port=settings.SMTP_PORT,
            username=settings.SMTP_USER,
            password=settings.SMTP_PASSWORD,
            start_tls=True,
        )
        return True
    except Exception as e:
        print(f"Email send error: {e}")
        return False
