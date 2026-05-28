from pydantic import BaseModel
from typing import List, Optional

class IGGUpload(BaseModel):
    userId: str
    foodName: str
    iggLevel: str # Low, Medium, High
    notes: Optional[str] = ""

class MicrobiomeUpload(BaseModel):
    userId: str
    bacteriaName: str
    activityLevel: str # Good, Moderate, Poor
    notes: Optional[str] = ""

class DailyLog(BaseModel):
    userId: str
    date: str
    breakfast: str
    lunch: str
    dinner: str
    snacks: str
    sleepHours: float
    waterIntakeLiters: float
    exerciseMinutes: int

class SymptomLog(BaseModel):
    userId: str
    date: str
    symptom: str # Bloating, fatigue, acidity, headache, etc.
    severity: int # 1 to 10
    relatedFood: Optional[str] = ""

class AnalysisResponse(BaseModel):
    userId: str
    triggerFoods: List[str]
    safeFoods: List[str]
    gutHealthScore: int
    recommendations: List[str]

class DietPlanResponse(BaseModel):
    userId: str
    breakfast: str
    lunch: str
    dinner: str
    snacks: str
    avoid: List[str]
