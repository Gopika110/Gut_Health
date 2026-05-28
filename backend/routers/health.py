from fastapi import APIRouter

router = APIRouter()

@router.get("/health")
def health_check():
    return {
        "status": "success",
        "data": {
            "message": "Gut Health API is up and running",
            "version": "1.0.0"
        }
    }
