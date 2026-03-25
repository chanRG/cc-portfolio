from fastapi import APIRouter
from app.schemas.contact import ContactRequest, ContactResponse
from app.core.email import send_contact_email

router = APIRouter()


@router.post("/contact", response_model=ContactResponse)
async def submit_contact(data: ContactRequest):
    success = await send_contact_email(
        name=data.name,
        email=data.email,
        subject=data.subject,
        message=data.message,
    )

    if success:
        return ContactResponse(
            success=True,
            message="Mensaje enviado correctamente. ¡Gracias por contactar!",
        )

    return ContactResponse(
        success=False,
        message="Error al enviar el mensaje. Por favor, inténtalo de nuevo.",
    )
