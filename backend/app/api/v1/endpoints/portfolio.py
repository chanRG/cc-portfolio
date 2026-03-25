from fastapi import APIRouter, HTTPException
from app.schemas.portfolio import PortfolioResponse, ProjectShowcase
from app.data.portfolio_data import PERSONAL_INFO, EDUCATION, EXPERIENCE, PROJECTS

router = APIRouter()


@router.get("/portfolio", response_model=PortfolioResponse)
async def get_portfolio():
    return PortfolioResponse(
        personal_info=PERSONAL_INFO,
        education=EDUCATION,
        experience=EXPERIENCE,
        projects=PROJECTS,
    )


@router.get("/portfolio/projects", response_model=list[ProjectShowcase])
async def get_projects():
    return PROJECTS


@router.get("/portfolio/projects/{slug}", response_model=ProjectShowcase)
async def get_project(slug: str):
    for project in PROJECTS:
        if project["slug"] == slug:
            return project
    raise HTTPException(status_code=404, detail="Project not found")
