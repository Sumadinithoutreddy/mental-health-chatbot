from typing import Literal
from pydantic import BaseModel, Field, field_validator


class ChatRequest(BaseModel):

    message: str = Field(
        ...,
        min_length=1,
        max_length=2000
    )

    language: Literal["en", "te", "hi"] = Field(
        default="en",
        description="Selected response language"
    )

    # ===============================
    # VALIDATE MESSAGE
    # ===============================

    @field_validator("message", mode="before")
    @classmethod
    def validate_message(cls, value):

        if not isinstance(value, str):
            raise ValueError("Message must be a string")

        value = value.strip()

        if not value:
            raise ValueError("Message cannot be empty")

        return value