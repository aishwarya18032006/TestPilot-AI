from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class UserBase(BaseModel):
    name: str
    email: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class WebsiteTestCreate(BaseModel):
    url: str

class WebsiteTestResponse(BaseModel):
    id: int
    user_id: int
    url: str
    health_score: int
    status: str
    broken_links: int
    load_time: float
    issues_found: int
    images_checked: Optional[int] = None
    forms_checked: Optional[int] = None
    buttons_checked: Optional[int] = None
    console_errors: Optional[int] = None
    http_status: Optional[int] = None
    screenshot_path: Optional[str] = None
    report_path: Optional[str] = None
    seo_score: Optional[int] = None
    accessibility_score: Optional[int] = None
    ai_analysis: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

class ChatbotTestCreate(BaseModel):
    url: str
    scenario: str

class ChatbotTestResponse(BaseModel):
    id: int
    user_id: int
    url: str
    scenario: str
    health_score: int
    status: str
    context_retention: int
    hallucination_risk: int
    safety_score: int
    intent_accuracy: Optional[int] = None
    response_relevance: Optional[int] = None
    helpfulness: Optional[int] = None
    professional_tone: Optional[int] = None
    completeness: Optional[int] = None
    response_time: float
    transcript: Optional[str] = None
    ai_analysis: Optional[str] = None
    report_path: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True
