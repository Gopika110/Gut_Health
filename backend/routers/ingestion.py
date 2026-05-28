from fastapi import APIRouter
from models.schemas import IgGReport, MicrobiomeReport, DailyLog, SymptomLog, StandardResponse
from services.storage_service import storage

router = APIRouter()

@router.post("/upload-igg", response_model=StandardResponse)
def upload_igg(report: IgGReport):
    storage.save_igg(report)
    high_risk = [f.name for f in report.foods if f.level == "High"]
    return {
        "status": "success",
        "data": {"high_risk_foods": high_risk}
    }

@router.post("/upload-microbiome", response_model=StandardResponse)
def upload_microbiome(report: MicrobiomeReport):
    storage.save_microbiome(report)
    
    # Simple classification logic
    high_count = len([b for b in report.bacteria if b.activity == "High"])
    if high_count > 5:
        classification = "Good"
    elif high_count > 2:
        classification = "Moderate"
    else:
        classification = "Poor"
        
    return {
        "status": "success",
        "data": {"classification": classification}
    }

@router.post("/daily-log", response_model=StandardResponse)
def log_daily(log: DailyLog):
    storage.add_daily_log(log)
    return {
        "status": "success",
        "data": {"message": "Daily log recorded"}
    }

@router.post("/symptoms", response_model=StandardResponse)
def log_symptoms(symptoms: SymptomLog):
    storage.add_symptom_log(symptoms)
    return {
        "status": "success",
        "data": {"message": "Symptoms recorded"}
    }
