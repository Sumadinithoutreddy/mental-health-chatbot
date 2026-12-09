import requests
import os
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("OPENROUTER_API_KEY")


def get_ai_response(user_message):

    url = "https://openrouter.ai/api/v1/chat/completions"

    if not API_KEY:
        print("OpenRouter API key is missing")
        return "AI service is currently unavailable."

    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    }

    data = {
        "model": "openrouter/free",
        "messages": [
            {
                "role": "system",
                "content": (
                    "You are MindCare AI, a supportive "
                    "mental wellness assistant. "
                    "Respond with empathy and kindness. "
                    "Use simple and encouraging language. "
                    "Do not diagnose medical conditions "
                    "or recommend medication. "
                    "Encourage professional support when needed. "
                    "If someone is in immediate danger, encourage "
                    "contacting emergency services and a trusted person."
                )
            },
            {
                "role": "user",
                "content": user_message
            }
        ]
    }

    try:

        response = requests.post(
            url,
            headers=headers,
            json=data,
            timeout=60
        )

        print("OpenRouter Status:", response.status_code)

        if response.status_code != 200:
            return (
                "I'm having trouble connecting right now. "
                "Please try again shortly."
            )

        result = response.json()

        reply = result["choices"][0]["message"]["content"]

        if not reply:
            return "I'm unable to respond right now. Please try again."

        return reply

    except (requests.RequestException, ValueError,
            KeyError, IndexError, TypeError) as error:

        print("AI service error:", type(error).__name__)

        return (
            "Sorry, something went wrong. "
            "Please try again later."
        )