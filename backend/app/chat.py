from fastapi import APIRouter

router = APIRouter()

@router.post("/message")
def chat_message(message: dict):
    return {"reply": "This is a sample reply."}