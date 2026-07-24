"""
Health check endpoints
"""
from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
async def health_check():
    """
    Health check endpoint
    Returns service health status
    """
    return {
        "status": "healthy",
        "service": "disbursement-api",
    }


@router.get("/health/ready")
async def readiness_check():
    """
    Readiness check endpoint
    Checks if service is ready to handle requests
    """
    # TODO: Add database connectivity check
    # TODO: Add Redis connectivity check
    return {
        "status": "ready",
        "checks": {
            "database": "pending_implementation",
            "redis": "pending_implementation",
        },
    }
