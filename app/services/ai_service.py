
import requests
import os
import unicodedata
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("OPENROUTER_API_KEY")

AI_MODEL = os.getenv(
    "OPENROUTER_MODEL",
    "openrouter/free"
)


# ===============================
# SUPPORTED LANGUAGES
# ===============================

SUPPORTED_LANGUAGES = {
    "en": "English",
    "te": "Telugu",
    "hi": "Hindi"
}


# ===============================
# LANGUAGE INSTRUCTIONS
# ===============================

LANGUAGE_INSTRUCTIONS = {

    "en": (
        "Respond in clear, natural English. "
        "Use simple and meaningful sentences."
    ),

    "te": (
        "Respond in natural Telugu using Telugu script. "
        "Do not mix unrelated English or foreign words. "
        "Use grammatically correct Telugu sentences. "
        "మీ సమాధానం సహజమైన తెలుగులో ఉండాలి. "
        "సులభమైన పదాలతో అర్థవంతంగా స్పందించండి."
    ),

    "hi": (
        "Respond in natural Hindi using Devanagari script. "
        "Do not mix unrelated foreign words. "
        "सरल और स्वाभाविक हिंदी में उत्तर दें।"
    )
}


# ===============================
# MULTILINGUAL ERROR MESSAGES
# ===============================

ERROR_MESSAGES = {

    "en": {
        "unavailable": "AI service is currently unavailable.",
        "connection": "I'm having trouble connecting right now. Please try again shortly.",
        "empty": "I'm unable to respond right now. Please try again.",
        "error": "Sorry, something went wrong. Please try again later.",
        "language": "Sorry, I couldn't generate a clear response in your selected language. Please try again.",
        "safety": "If you are in immediate danger, contact local emergency services or a trusted person."
    },

    "te": {
        "unavailable": "AI సేవ ప్రస్తుతం అందుబాటులో లేదు.",
        "connection": "ప్రస్తుతం కనెక్ట్ చేయడంలో సమస్య ఉంది. దయచేసి కొద్దిసేపటి తర్వాత ప్రయత్నించండి.",
        "empty": "ప్రస్తుతం స్పందించలేకపోతున్నాను. దయచేసి మళ్లీ ప్రయత్నించండి.",
        "error": "క్షమించండి, ఏదో సమస్య ఏర్పడింది. దయచేసి తర్వాత ప్రయత్నించండి.",
        "language": "క్షమించండి, మీ భాషలో స్పష్టమైన సమాధానం ఇవ్వలేకపోయాను. దయచేసి మళ్లీ ప్రయత్నించండి.",
        "safety": "మీరు తక్షణ ప్రమాదంలో ఉంటే స్థానిక అత్యవసర సేవలను లేదా మీరు నమ్మే వ్యక్తిని సంప్రదించండి."
    },

    "hi": {
        "unavailable": "AI सेवा अभी उपलब्ध नहीं है।",
        "connection": "अभी कनेक्ट करने में समस्या हो रही है। कृपया थोड़ी देर बाद फिर प्रयास करें।",
        "empty": "मैं अभी जवाब नहीं दे पा रहा हूँ। कृपया फिर प्रयास करें।",
        "error": "क्षमा करें, कुछ समस्या हुई है। कृपया बाद में फिर प्रयास करें।",
        "language": "क्षमा करें, आपकी चुनी हुई भाषा में स्पष्ट उत्तर नहीं दे पाया। कृपया फिर प्रयास करें।",
        "safety": "यदि आप तत्काल खतरे में हैं, तो स्थानीय आपातकालीन सेवाओं या किसी भरोसेमंद व्यक्ति से संपर्क करें।"
    }
}


# ===============================
# VALIDATE RESPONSE LANGUAGE
# ===============================

def is_valid_language(text, language):

    if not isinstance(text, str) or not text.strip():
        return False

    letters = [
        char for char in text
        if char.isalpha()
    ]

    if not letters:
        return False

    scripts = {
        "en": "LATIN",
        "te": "TELUGU",
        "hi": "DEVANAGARI"
    }

    expected_script = scripts[language]

    matching_letters = sum(
        1 for char in letters
        if expected_script in unicodedata.name(char, "")
    )

    ratio = matching_letters / len(letters)

    return ratio >= 0.85


# ===============================
# GENERATE AI RESPONSE
# ===============================

def get_ai_response(user_message, language="en"):

    if language not in SUPPORTED_LANGUAGES:
        language = "en"

    selected_language = SUPPORTED_LANGUAGES[language]

    errors = ERROR_MESSAGES[language]

    def fallback(key):
        return errors[key] + "\n\n" + errors["safety"]

    url = "https://openrouter.ai/api/v1/chat/completions"

    if not API_KEY:

        print("OpenRouter API key is missing")

        return fallback("unavailable")

    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    }

    # Mental wellness system prompt

    system_prompt = (
        "You are MindCare AI, a supportive mental wellness assistant. "

        "Respond with empathy, kindness and respect. "

        "Understand the user's message before answering. "

        "Give relevant, meaningful and practical support. "

        "Use simple language and short paragraphs. "

        "Keep the response concise. "

        f"Always respond in {selected_language}, "
        "regardless of the language used by the user. "

        f"{LANGUAGE_INSTRUCTIONS[language]} "

        "Do not insert random words or unrelated information. "

        "Do not diagnose medical conditions or recommend medication. "

        "Do not claim to be a doctor or therapist. "

        "Do not encourage emotional dependency on the chatbot. "

        "Encourage professional support when appropriate. "

        "If the user mentions self-harm, suicide or immediate danger, "
        "respond compassionately and prioritize safety. "

        "For immediate danger, encourage contacting local emergency "
        "services and a trusted person. "

        "Do not invent emergency contact numbers. "
    )

    # Maximum two attempts

    for attempt in range(2):

        prompt = system_prompt

        if attempt == 1:

            prompt += (
                f" Carefully check your answer before responding. "
                f"Use natural {selected_language} and avoid "
                "unrelated words from other languages."
            )

        data = {
            "model": AI_MODEL,

            "temperature": 0.3,

            "max_tokens": 600,

            "messages": [
                {
                    "role": "system",
                    "content": prompt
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
                timeout=30
            )

            print(
                "OpenRouter Status:",
                response.status_code
            )

            if response.status_code != 200:


                return fallback("connection")
            result = response.json()

            print(
                "AI Model:",
                result.get("model", AI_MODEL)
            )

            reply = result["choices"][0]["message"]["content"]

            if not isinstance(reply, str) or not reply.strip():

                continue

            reply = reply.strip()

            if is_valid_language(reply, language):

                return reply

            print(
                "Language validation failed. Attempt:",
                attempt + 1
            )

        except (
            requests.RequestException,
            ValueError,
            KeyError,
            IndexError,
            TypeError
        ) as error:

            print(
                "AI service error:",
                type(error).__name__
            )

            return fallback("error")

    return fallback("language")
