import os
from pymongo import MongoClient
from app.config import MONGO_URL

client = MongoClient(MONGO_URL)

# Database configuration

DB_NAME = os.getenv(
    "DB_NAME",
    "mental_health_chatbot"
)

db = client[DB_NAME]

users_collection = db["users"]
chat_collection = db["chats"]