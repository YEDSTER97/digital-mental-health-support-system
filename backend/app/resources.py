from fastapi import APIRouter

router = APIRouter()

@router.get("/list")
def list_resources():
    return {"resources": ["Video on stress management", "Audio guided meditation"]}