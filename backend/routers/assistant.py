from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from ai_manager import generate_ai_response
import models, auth

router = APIRouter(
    prefix="/api/assistant",
    tags=["assistant"]
)

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    history: List[ChatMessage]

class ChatResponse(BaseModel):
    response: str

@router.post("/chat", response_model=ChatResponse)
async def chat(
    request: ChatRequest,
    current_user: models.User = Depends(auth.get_current_user)
):
    system_prompt = """
    You are the QAForge AI Assistant, a professional SDET and QA expert. 
    You are embedded as a floating widget in the QAForge SaaS platform.
    Your goal is to help users understand their automated website testing and chatbot testing results, explain technical terms (like SEO, Accessibility, Health Scores, Hallucination Risk), and provide actionable recommendations.
    Always maintain a professional, concise, and helpful tone. Format your responses with markdown if helpful.
    """
    
    # Format history for the prompt
    history_text = "\n".join([f"{msg.role.capitalize()}: {msg.content}" for msg in request.history[-5:]]) # limit context to last 5 messages
    prompt = f"Chat History:\n{history_text}\n\nUser: {request.message}\nAssistant:"
    
    # We set json_mode=False because we want plain text markdown
    response_text = await generate_ai_response(prompt, system_prompt, json_mode=False)
    
    if not response_text:
        # Fallback if all providers fail
        response_text = "I'm currently experiencing high traffic. Please try again in a moment."
        
    return {"response": response_text}
