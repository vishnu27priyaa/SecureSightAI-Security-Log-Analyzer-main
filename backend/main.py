from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import HTTPException
from fastapi.responses import JSONResponse
from backend.api import upload, train, predict, dashboard, alerts
import logging

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="SecureSight AI",
    description="AI-Powered Security Log Analyzer",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Include API routers
app.include_router(upload.router, prefix="/upload", tags=["upload"])
app.include_router(train.router, prefix="/train", tags=["training"])
app.include_router(predict.router, prefix="/predict", tags=["prediction"])
app.include_router(dashboard.router, prefix="/dashboard", tags=["dashboard"])
app.include_router(alerts.router, prefix="/alerts", tags=["alerts"])

# Health check endpoint
@app.get("/health")
def health_check():
    """Health check endpoint for monitoring"""
    return {"status": "healthy", "service": "SecureSight AI"}

# Root endpoint
@app.get("/")
def root():
    """Root endpoint with API information"""
    return {
        "name": "SecureSight AI",
        "description": "AI-Powered Security Log Analyzer",
        "version": "1.0.0",
        "docs": "/docs",
        "health": "/health"
    }

# Global exception handler
@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    logger.error(f"HTTP Exception: {exc.status_code} - {exc.detail}")
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )

# Startup event
@app.on_event("startup")
async def startup_event():
    logger.info("SecureSight AI API starting up...")
    logger.info("Available endpoints:")
    logger.info("  - POST /upload/cicids - Upload CICIDS dataset")
    logger.info("  - POST /upload/hdfs - Upload HDFS logs")
    logger.info("  - POST /train/network-model - Train network threat model")
    logger.info("  - POST /train/anomaly-model - Train anomaly detection model")
    logger.info("  - POST /predict/network-threat - Predict network threats")
    logger.info("  - POST /predict/log-anomaly - Detect log anomalies")
    logger.info("  - GET /dashboard/stats - Get dashboard statistics")
    logger.info("  - GET /alerts - Get active alerts")

# Shutdown event
@app.on_event("shutdown")
async def shutdown_event():
    logger.info("SecureSight AI API shutting down...")
