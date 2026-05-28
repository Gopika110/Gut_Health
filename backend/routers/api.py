from fastapi import APIRouter
from models.schemas import IGGUpload, MicrobiomeUpload, DailyLog, SymptomLog, AnalysisResponse, DietPlanResponse
from services.ai_service import save_igg, save_microbiome, save_daily_log, save_symptom, analyze_user_data, generate_diet_plan

router = APIRouter()

@router.post("/upload-igg")
def upload_igg(data: IGGUpload):
    return save_igg(data)

@router.post("/upload-microbiome")
def upload_microbiome(data: MicrobiomeUpload):
    return save_microbiome(data)

@router.post("/daily-log")
def daily_log(data: DailyLog):
    return save_daily_log(data)

@router.post("/symptoms")
def symptoms(data: SymptomLog):
    return save_symptom(data)

@router.get("/analyze/{user_id}", response_model=AnalysisResponse)
def analyze(user_id: str):
    return analyze_user_data(user_id)

@router.get("/diet-plan/{user_id}", response_model=DietPlanResponse)
def diet_plan(user_id: str):
    return generate_diet_plan(user_id)
