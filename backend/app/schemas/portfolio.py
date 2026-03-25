from pydantic import BaseModel
from typing import List, Optional


class PersonalInfo(BaseModel):
    name: str
    location: str
    email: str
    linkedin: str
    tagline: str
    bio: str


class EducationItem(BaseModel):
    title: str
    institution: str
    year_range: str
    description: Optional[str] = None


class ExperienceItem(BaseModel):
    title: str
    company: str
    year_range: str
    description: str
    tags: List[str] = []


class ProjectShowcase(BaseModel):
    slug: str
    title: str
    category: str
    client: Optional[str] = None
    role: str
    description: str
    images: List[str]
    mockup_type: str  # phone | laptop | magazine | photo_grid
    tags: List[str] = []


class PortfolioResponse(BaseModel):
    personal_info: PersonalInfo
    education: List[EducationItem]
    experience: List[ExperienceItem]
    projects: List[ProjectShowcase]
