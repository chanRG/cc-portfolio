from fastapi import APIRouter
from app.api.v1.endpoints import health, portfolio, contact

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(portfolio.router, tags=["portfolio"])
api_router.include_router(contact.router, tags=["contact"])
