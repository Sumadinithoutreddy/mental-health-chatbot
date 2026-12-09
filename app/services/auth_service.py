from fastapi import HTTPException
from app.utils.database import users_collection
from app.utils.security import (
    hash_password,
    verify_password,
    create_access_token
)


def register_user(name, email, password):

    existing_user = users_collection.find_one({"email": email})

    if existing_user:
        raise HTTPException(
            status_code=409,
            detail="User already exists"
        )

    hashed_pw = hash_password(password)

    user_data = {
        "name": name,
        "email": email,
        "password": hashed_pw
    }

    users_collection.insert_one(user_data)

    token = create_access_token({"email": email})

    return {
        "message": "User registered successfully",
        "token": token
    }


def login_user(email, password):

    user = users_collection.find_one({"email": email})

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(password, user["password"]):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    token = create_access_token({"email": email})

    return {
        "message": "Login successful",
        "token": token,
        "token_type": "bearer",
        "name": user["name"]
    }