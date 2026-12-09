from fastapi import APIRouter, Request

from app.models.user_model import UserCreate, UserLogin
from app.services.auth_service import register_user, login_user
from app.utils.rate_limiter import check_rate_limit

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post("/register")
def register(user: UserCreate, request: Request):

    client_ip = request.client.host if request.client else "unknown"

    check_rate_limit(
        key=f"register:{client_ip}",
        limit=3,
        window=60
    )

    return register_user(
        user.name,
        user.email,
        user.password
    )


@router.post("/login")
def login(user: UserLogin, request: Request):

    client_ip = request.client.host if request.client else "unknown"

    check_rate_limit(
        key=f"login:{client_ip}",
        limit=5,
        window=60
    )

    return login_user(
        user.email,
        user.password
    )