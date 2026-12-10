
import re
import unicodedata


# ===============================
# MULTILINGUAL EMOTION KEYWORDS
# ===============================

EMOTION_KEYWORDS = {

    "sad": [

        # English
        "sad", "sadness", "depressed", "unhappy",
        "lonely", "crying", "hopeless", "upset",
        "heartbroken", "miserable",

        # Telugu
        "బాధ", "బాధగా", "దుఃఖం", "దుఃఖంగా",
        "ఏడుపు", "ఏడుస్తున్నాను", "ఒంటరిగా",
        "నిరాశ", "విచారం", "విచారంగా",

        # Hindi
        "उदास", "उदासी", "दुखी", "दुःख",
        "दुख", "अकेला", "अकेली", "निराश",
        "परेशान", "रोना"
    ],

    "happy": [

        # English
        "happy", "happiness", "excited",
        "joyful", "great", "wonderful",
        "delighted", "cheerful", "glad",

        # Telugu
        "సంతోషం", "సంతోషంగా", "ఆనందం",
        "ఆనందంగా", "ఉత్సాహంగా", "ఉల్లాసంగా",
        "హాయిగా",

        # Hindi
        "खुश", "खुशी", "प्रसन्न",
        "आनंद", "उत्साहित", "बहुत अच्छा"
    ],

    "stress": [

        # English
        "stress", "stressed", "stressful",
        "anxious", "anxiety", "worried",
        "pressure", "tension", "overwhelmed",
        "nervous", "scared", "afraid",

        # Telugu
        "ఒత్తిడి", "ఒత్తిడిగా", "ఆందోళన",
        "ఆందోళనగా", "భయం", "భయంగా",
        "కంగారు", "కంగారుగా", "టెన్షన్",
        "చింత",

        # Hindi
        "तनाव", "तनावग्रस्त", "चिंता",
        "चिंतित", "घबराहट", "घबराया",
        "घबराई", "डर", "दबाव", "टेंशन"
    ],

    "angry": [

        # English
        "angry", "anger", "mad", "furious",
        "annoyed", "irritated", "frustrated",

        # Telugu
        "కోపం", "కోపంగా", "చిరాకు",
        "ఆగ్రహం", "ఆవేశం", "విసుగు",

        # Hindi
        "गुस्सा", "क्रोध", "नाराज",
        "नाराज़", "चिड़चिड़ा", "चिढ़",
        "गुस्से"
    ]
}


# ===============================
# NEGATIVE EXPRESSIONS
# ===============================

NEGATIVE_EXPRESSIONS = {

    "not happy": "sad",
    "not feeling happy": "sad",
    "not feeling good": "sad",
    "not sad": "neutral",
    "not angry": "neutral",
    "not stressed": "neutral",
    "not anxious": "neutral",

    "సంతోషంగా లేను": "sad",
    "బాధగా లేదు": "neutral",
    "కోపంగా లేను": "neutral",
    "ఒత్తిడిగా లేదు": "neutral",

    "खुश नहीं": "sad",
    "उदास नहीं": "neutral",
    "गुस्सा नहीं": "neutral",
    "तनाव नहीं": "neutral"
}


# ===============================
# NORMALIZE MESSAGE
# ===============================

def normalize_text(message):

    message = unicodedata.normalize(
        "NFC", message
    )

    message = message.casefold()

    return " ".join(message.split())


# ===============================
# KEYWORD MATCHING
# ===============================

def contains_keyword(message, keyword):

    keyword = normalize_text(keyword)

    if keyword.isascii():

        pattern = (
            r"\b" + re.escape(keyword) + r"\b"
        )

        return bool(
            re.search(pattern, message)
        )

    return keyword in message


# ===============================
# DETECT EMOTION
# ===============================

def detect_emotion(message: str):

    if not isinstance(message, str):
        return "neutral"

    message = normalize_text(message)

    if not message:
        return "neutral"

    # Check common negative expressions

    for phrase, emotion in NEGATIVE_EXPRESSIONS.items():

        if contains_keyword(message, phrase):
            return emotion

    # Calculate emotion scores

    scores = {
        "sad": 0,
        "happy": 0,
        "stress": 0,
        "angry": 0
    }

    for emotion, keywords in EMOTION_KEYWORDS.items():

        for keyword in keywords:

            if contains_keyword(message, keyword):

                scores[emotion] += 1

    highest_score = max(scores.values())

    if highest_score == 0:
        return "neutral"

    detected = [
        emotion
        for emotion, score in scores.items()
        if score == highest_score
    ]

    # Avoid guessing when emotions are tied

    if len(detected) > 1:
        return "neutral"

    return detected[0]


# ===============================
# DEFAULT CHATBOT REPLIES
# ===============================

def chatbot_reply(emotion):

    replies = {

        "sad": (
            "I'm sorry you're feeling sad. "
            "I'm here to listen."
        ),

        "happy": (
            "That's wonderful to hear! "
            "Keep enjoying the positive moments."
        ),

        "stress": (
            "Try taking a short break and "
            "focusing on one thing at a time."
        ),

        "angry": (
            "It's okay to feel angry sometimes. "
            "Give yourself some time before reacting."
        ),

        "neutral": (
            "I'm here to listen. "
            "Tell me more about how you're feeling."
        )
    }

    return replies.get(
        emotion, replies["neutral"]
    )
