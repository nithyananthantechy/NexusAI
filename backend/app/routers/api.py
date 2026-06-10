from fastapi import APIRouter
from app.routers import login, assets

api_router = APIRouter()
api_router.include_router(login.router, tags=["login"])
api_router.include_router(assets.router, prefix="/assets", tags=["assets"])
