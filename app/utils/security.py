from passlib.context import CryptContext
from jose import jwt, JWTError
from datetime import datetime, timedelta, timezone
from app.config import SECRET_KEY


# ===============================
# SECURITY CONFIGURATION
# ===============================

ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

if not SECRET_KEY or len(SECRET_KEY) < 32:
    raise RuntimeError(
        "SECRET_KEY must contain at least 32 characters"
    )


# ===============================
# PASSWORD HASHING
# ===============================

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


def hash_password(password: str):

    return pwd_context.hash(password)


# ===============================
# PASSWORD VERIFICATION
# ===============================

def verify_password(plain_password, hashed_password):

    try:

        return pwd_context.verify(
            plain_password,
            hashed_password
        )

    except (ValueError, TypeError):

        return False


# ===============================
# CREATE JWT TOKEN
# ===============================

def create_access_token(data: dict):

    to_encode = data.copy()

    now = datetime.now(timezone.utc)

    expire = now + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({
        "exp": expire,
        "iat": now
    })

    return jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )


# ===============================
# VERIFY JWT TOKEN
# ===============================

def decode_access_token(token: str):

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM],
            options={
                "require_exp": True,
                "require_iat": True
            }
        )

        email = payload.get("email")

        if not isinstance(email, str) or not email.strip():

            raise JWTError("Invalid token identity")

        return payload

    except JWTError:

        raise ValueError(
            "Invalid or expired access token"
        ) from None