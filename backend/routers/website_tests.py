from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

import models, schemas, auth, database
from testing_engine import run_website_test
from pdf_generator import generate_pdf_report

router = APIRouter(
    prefix="/api/tests/website",
    tags=["website_tests"]
)

@router.post("/", response_model=schemas.WebsiteTestResponse)
async def create_website_test(
    test_req: schemas.WebsiteTestCreate,
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    print("[LOG] Website test started")
    print(f"[LOG] URL received: {test_req.url}")
    
    # 1. Run the test engine
    results = await run_website_test(test_req.url)
    
    if results.get("success") is False:
        from fastapi.responses import JSONResponse
        return JSONResponse(status_code=500, content=results)
        
    print("[LOG] Metrics collected")
    
    from ai_manager import explain_website_failures
    import json
    print("[LOG] Generating AI Explanations...")
    analysis = await explain_website_failures(results)
    results["ai_analysis"] = json.dumps(analysis) if analysis else None
        
    # 2. Generate PDF report
    pdf_path = generate_pdf_report(results)
    
    # 3. Save to database
    db_test = models.WebsiteTest(
        user_id=current_user.id,
        url=results["url"],
        health_score=results.get("health_score"),
        status=results.get("status", "Failed"),
        broken_links=results.get("broken_links"),
        load_time=results.get("load_time"),
        issues_found=results.get("issues_found"),
        images_checked=results.get("images_checked"),
        forms_checked=results.get("forms_checked"),
        buttons_checked=results.get("buttons_checked"),
        console_errors=results.get("console_errors"),
        http_status=results.get("http_status"),
        seo_score=results.get("seo_score"),
        accessibility_score=results.get("accessibility_score"),
        ai_analysis=results.get("ai_analysis"),
        screenshot_path=results.get("screenshot_path"),
        report_path=pdf_path
    )
    db.add(db_test)
    db.commit()
    db.refresh(db_test)
    print(f"[LOG] Database saved: test ID {db_test.id}")
    print("[LOG] Returning results")
    import json
    # Convert SQLAlchemy object to dictionary for printing
    dict_response = {
        "id": db_test.id,
        "user_id": db_test.user_id,
        "url": db_test.url,
        "health_score": db_test.health_score,
        "status": db_test.status,
        "broken_links": db_test.broken_links,
        "load_time": db_test.load_time,
        "issues_found": db_test.issues_found,
        "images_checked": db_test.images_checked,
        "forms_checked": db_test.forms_checked,
        "buttons_checked": db_test.buttons_checked,
        "console_errors": db_test.console_errors,
        "http_status": db_test.http_status,
        "seo_score": db_test.seo_score,
        "accessibility_score": db_test.accessibility_score,
        "ai_analysis": db_test.ai_analysis,
        "screenshot_path": db_test.screenshot_path,
        "report_path": db_test.report_path,
    }
    print(f"[LOG] Final API Response:\n{json.dumps(dict_response, indent=2)}")
    
    return db_test

@router.get("/", response_model=List[schemas.WebsiteTestResponse])
def get_website_tests(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    tests = db.query(models.WebsiteTest).filter(models.WebsiteTest.user_id == current_user.id).order_by(models.WebsiteTest.created_at.desc()).offset(skip).limit(limit).all()
    return tests
