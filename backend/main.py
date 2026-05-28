import uvicorn
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import api

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger("gut-health-backend")

app = FastAPI(
    title="Gut Health & Food Sensitivity API",
    description="Backend for personalized food sensitivity discovery and gut health monitoring.",
    version="1.0.0"
)

# Enable CORS for React frontend
origins = [
    "http://localhost:3000",
    "http://localhost:3001",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(api.router, prefix="/api", tags=["API"])

@app.on_event("startup")
async def startup_event():
    logger.info("Starting up the Gut Health Backend Server...")

@app.on_event("shutdown")
async def shutdown_event():
    logger.info("Shutting down the Gut Health Backend Server...")

if __name__ == "__main__":
    # Start Uvicorn server
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)