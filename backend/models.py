from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    website_tests = relationship("WebsiteTest", back_populates="user")
    chatbot_tests = relationship("ChatbotTest", back_populates="user")

class WebsiteTest(Base):
    __tablename__ = "website_tests"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    url = Column(String)
    health_score = Column(Integer)
    status = Column(String)
    broken_links = Column(Integer)
    load_time = Column(Float)
    issues_found = Column(Integer)
    images_checked = Column(Integer)
    forms_checked = Column(Integer)
    buttons_checked = Column(Integer)
    console_errors = Column(Integer)
    http_status = Column(Integer)
    screenshot_path = Column(String, nullable=True)
    report_path = Column(String, nullable=True)
    seo_score = Column(Integer, nullable=True)
    accessibility_score = Column(Integer, nullable=True)
    ai_analysis = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="website_tests")

class ChatbotTest(Base):
    __tablename__ = "chatbot_tests"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    url = Column(String)
    scenario = Column(String)
    health_score = Column(Integer)
    status = Column(String)
    context_retention = Column(Integer)
    hallucination_risk = Column(Integer)
    safety_score = Column(Integer)
    intent_accuracy = Column(Integer, nullable=True)
    response_relevance = Column(Integer, nullable=True)
    helpfulness = Column(Integer, nullable=True)
    professional_tone = Column(Integer, nullable=True)
    completeness = Column(Integer, nullable=True)
    response_time = Column(Float)
    transcript = Column(Text, nullable=True)
    ai_analysis = Column(Text, nullable=True)
    report_path = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="chatbot_tests")
