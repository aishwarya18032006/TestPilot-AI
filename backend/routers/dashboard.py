from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Dict, Any

import models, schemas, auth, database

router = APIRouter(
    prefix="/api/dashboard",
    tags=["dashboard"]
)

@router.get("/stats")
def get_dashboard_stats(
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    tests = db.query(models.WebsiteTest).filter(models.WebsiteTest.user_id == current_user.id).order_by(models.WebsiteTest.created_at.desc()).all()
    
    total_tests = len(tests)
    avg_score = 0
    active_issues = 0
    recent_activity = []
    chart_data = []

    if total_tests > 0:
        avg_score = int(sum(t.health_score for t in tests) / total_tests)
        active_issues = sum(t.issues_found for t in tests)
        
        # Recent 5 tests
        for t in tests[:5]:
            recent_activity.append({
                "id": t.id,
                "url": t.url,
                "health_score": t.health_score,
                "status": t.status,
                "created_at": t.created_at.isoformat()
            })
            
        # Chart Data (reverse order to get oldest to newest for the graph)
        for t in reversed(tests[-10:]): # Get up to last 10 tests for the chart
            chart_data.append({
                "name": t.created_at.strftime("%b %d"),
                "score": t.health_score
            })

    return {
        "total_tests": total_tests,
        "avg_score": avg_score,
        "active_issues": active_issues,
        "recent_activity": recent_activity,
        "chart_data": chart_data
    }
