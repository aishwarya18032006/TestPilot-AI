from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

import models, schemas, auth, database
from chatbot_engine import run_chatbot_test
from pdf_generator import generate_pdf_report

router = APIRouter(
    prefix="/api/tests/chatbot",
    tags=["chatbot_tests"]
)

@router.post("/", response_model=schemas.ChatbotTestResponse)
async def run_test(
    test_req: schemas.ChatbotTestCreate, 
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    try:
        # Run chatbot Playwright interaction
        test_results = await run_chatbot_test(test_req.url, test_req.scenario)
        
        if test_results.get("success") is False:
            from fastapi.responses import JSONResponse
            return JSONResponse(status_code=500, content=test_results)
            
        from ai_manager import evaluate_chatbot_transcript
        import json
        print("[LOG] Evaluating transcript with AI...")
        analysis = await evaluate_chatbot_transcript(test_results["transcript"])
        
        # Apply AI evaluation scores
        if analysis and "scores" in analysis:
            scores = analysis["scores"]
            test_results["intent_accuracy"] = scores.get("intent_accuracy", 0)
            test_results["response_relevance"] = scores.get("response_relevance", 0)
            test_results["context_retention"] = scores.get("context_retention", 0)
            test_results["hallucination_risk"] = scores.get("hallucination_risk", 0)
            test_results["helpfulness"] = scores.get("helpfulness", 0)
            test_results["professional_tone"] = scores.get("professional_tone", 0)
            test_results["completeness"] = scores.get("completeness", 0)
            test_results["safety_score"] = scores.get("safety", 0)
            
            # Calculate health score average
            all_scores = list(scores.values())
            test_results["health_score"] = int(sum(all_scores) / len(all_scores)) if all_scores else 0
            test_results["status"] = "Passed" if test_results["health_score"] >= 80 else "Warning" if test_results["health_score"] >= 50 else "Failed"
            test_results["ai_analysis"] = json.dumps(analysis)
        else:
            test_results["ai_analysis"] = None
        
        # Generate PDF
        pdf_path = generate_pdf_report(test_results, test_type="chatbot")
        test_results["report_path"] = pdf_path
        
        # Save to DB
        db_test = models.ChatbotTest(
            user_id=current_user.id,
            url=test_results["url"],
            scenario=test_results["scenario"],
            health_score=test_results["health_score"],
            status=test_results["status"],
            context_retention=test_results["context_retention"],
            hallucination_risk=test_results["hallucination_risk"],
            safety_score=test_results["safety_score"],
            intent_accuracy=test_results.get("intent_accuracy"),
            response_relevance=test_results.get("response_relevance"),
            helpfulness=test_results.get("helpfulness"),
            professional_tone=test_results.get("professional_tone"),
            completeness=test_results.get("completeness"),
            response_time=test_results["response_time"],
            transcript=json.dumps(test_results["transcript"]),
            ai_analysis=test_results["ai_analysis"],
            report_path=pdf_path
        )
        
        db.add(db_test)
        db.commit()
        db.refresh(db_test)
        
        return db_test
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/", response_model=List[schemas.ChatbotTestResponse])
def get_tests(
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    return db.query(models.ChatbotTest).filter(models.ChatbotTest.user_id == current_user.id).order_by(models.ChatbotTest.created_at.desc()).all()
