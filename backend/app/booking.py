from fastapi import APIRouter

router = APIRouter()

@router.get("/appointments")
def list_appointments():
    return {"appointments": []}