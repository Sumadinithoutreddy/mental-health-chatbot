from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.auth_routes import router as auth_router
from app.routes.chat_routes import router as chat_router


app = FastAPI(
    title="MindCare AI",
    description="Mental Wellness Chatbot API",
    version="1.0.0"
)


# ===============================
# ALLOWED FRONTEND ORIGINS
# ===============================

origins = [
    "http://127.0.0.1:5500",
    "http://localhost:5500",
    "https://sumadinithoutreddy.github.io"
]


# ===============================
# CORS CONFIGURATION
# ===============================

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)


# ===============================
# API ROUTES
# ===============================

app.include_router(auth_router)
app.include_router(chat_router)


@app.get("/")
def home():

    return {
        "message": "MindCare AI Backend Running",
        "status": "active",
        "version": "1.0.0"
    }