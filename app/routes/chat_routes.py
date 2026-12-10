from fastapi import APIRouter, Header, HTTPException, Depends
from app.utils.rate_limiter import check_rate_limit
from app.models.chat_model import ChatRequest
from app.services.chat_service import detect_emotion
from app.services.ai_service import get_ai_response
from app.utils.security import decode_access_token
from app.utils.database import chat_collection

router = APIRouter(
    prefix="/chat",
    tags=["Chatbot"]
)


# ===============================
# VERIFY AUTHENTICATED USER
# ===============================

def get_current_user(authorization: str = Header(None)):

    if not authorization:
        raise HTTPException(
            status_code=401,
            detail="Authorization token missing"
        )

    scheme, _, token = authorization.partition(" ")

    if scheme.lower() != "bearer" or not token.strip():

        raise HTTPException(
            status_code=401,
            detail="Invalid authorization format"
        )

    try:

        payload = decode_access_token(token.strip())

        email = payload.get("email")

        if not isinstance(email, str) or not email.strip():
            raise ValueError("Invalid user")

        return email

    except Exception:

        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )


# ===============================
# ANALYZE CHAT
# ===============================

@router.post("/analyze")
def analyze_chat(
    chat: ChatRequest,
    email: str = Depends(get_current_user)
):

    message = chat.message.strip()

    language = chat.language

    if not message or len(message) > 2000:

        raise HTTPException(
            status_code=422,
            detail="Message must contain 1 to 2000 characters"
        )

    # Rate limiting

    check_rate_limit(
        key=f"chat:{email}",
        limit=10,
        window=60
    )

    # Detect emotion

    emotion = detect_emotion(message)

    # Generate multilingual AI response

    ai_reply = get_ai_response(
        message,
        language
    )

    # Save conversation

    try:

        chat_collection.insert_one({
            "email": email,
            "message": message,
            "emotion": emotion,
            "reply": ai_reply,
            "language": language
        })

    except Exception:

        raise HTTPException(
            status_code=500,
            detail="Unable to save conversation"
        )

    return {
        "message": message,
        "emotion": emotion,
        "reply": ai_reply,
        "language": language
    }


# ===============================
# GET CHAT HISTORY
# ===============================

@router.get("/history")
def get_chat_history(
    email: str = Depends(get_current_user)
):

    try:

        chats = chat_collection.find(
            {"email": email},
            {
                "_id": 0,
                "message": 1,
                "emotion": 1,
                "reply": 1,
                "language": 1
            }
        ).sort("_id", -1)

        history = list(chats)

        # Support older conversations

        for chat in history:

            if "language" not in chat:
                chat["language"] = "en"

        return history

    except Exception:

        raise HTTPException(
            status_code=500,
            detail="Unable to load chat history"
        )


# ===============================
# DELETE CHAT HISTORY
# ===============================

@router.delete("/history")
def delete_chat_history(
    email: str = Depends(get_current_user)
):

    try:

        result = chat_collection.delete_many({
            "email": email
        })

        return {
            "message": "Chat history deleted successfully",
            "deleted_count": result.deleted_count
        }

    except Exception:

        raise HTTPException(
            status_code=500,
            detail="Unable to delete chat history"
        )