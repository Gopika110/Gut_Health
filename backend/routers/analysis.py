from fastapi import APIRouter
from models.schemas import StandardResponse
from services.analysis_service import AnalysisService

router = APIRouter()

@router.post("/analyze", response_model=StandardResponse)
def analyze_data():
    results = AnalysisService.analyze_all()
    return {
        "status": "success",
        "data": results
    }

@router.get("/diet-plan", response_model=StandardResponse)
def get_diet_plan():
    plan = AnalysisService.get_diet_plan()
    return {
        "status": "success",
        "data": plan
    }
