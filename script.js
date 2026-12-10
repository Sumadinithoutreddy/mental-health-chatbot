
// ===============================
// CONFIGURATION
// ===============================

const API_BASE_URL =
    ["localhost", "127.0.0.1"].includes(window.location.hostname)
        ? "http://127.0.0.1:8000"
        : "https://mindcare-ai-backend-1z32.onrender.com";

const MAX_MESSAGE_LENGTH = 2000;

let isBusy = false;

const chatBox = document.getElementById("chat-box");
const messageInput = document.getElementById("message");

const welcomeTemplate =
    chatBox.querySelector(".welcome-message").cloneNode(true);

messageInput.maxLength = MAX_MESSAGE_LENGTH;


// ===============================
// LANGUAGE TRANSLATIONS
// ===============================

const translations = {

    en: {
        language: "🌐 Language",
        subtitle: "Your Mental Wellness Companion",
        welcomeBack: "Welcome back",
        clearChat: "🧹 Clear Chat",
        deleteHistory: "🗑️ Delete History",
        logout: "🚪 Logout",
        welcomeHeading: "🌱 Welcome to MindCare AI",
        welcomeDescription: "A little space for your peace of mind.",
        feelingQuestion: "How are you feeling today?",
        happy: "😊 Happy",
        sad: "😔 Sad",
        stressed: "😰 Stressed",
        angry: "😡 Angry",
        messagePlaceholder: "Share what's on your mind...",
        send: "Send ➤",
        disclaimer: "🌿 AI wellness support, not professional medical care.",
        you: "You",
        detectedEmotion: "Detected Emotion",

        emotionSad: "Sad",
        emotionHappy: "Happy",
        emotionStress: "Stress",
        emotionAngry: "Angry",
        emotionNeutral: "Unclear",

        thinking: "Thinking... ⏳",
        expired: "Your session has expired. Please login again.",
        tooLong: "Please enter a message within 2000 characters.",
        processError: "Sorry, I could not process your message.",
        connectionError: "Unable to connect. Please try again.",
        noResponse: "No response received.",
        wait: "Please wait for the current request to finish.",
        confirmClear: "Clear conversations from the screen? Saved history will not be deleted.",
        confirmDelete: "Are you sure you want to permanently delete your chat history?",
        deleted: "Chat history deleted successfully 🗑️",
        deleteError: "Unable to delete chat history.",
        serverError: "Unable to connect to the server.",
        lightMode: "Switch to Light Mode",
        darkMode: "Switch to Dark Mode",
        themeToggle: "Toggle dark mode",
        languageLabel: "Select language",
        messageLabel: "Your message",
        moodHappy: "I am feeling happy today.",
        moodSad: "I am feeling sad today.",
        moodStressed: "I am feeling stressed today.",
        moodAngry: "I am feeling angry today."
    },

    te: {
        language: "🌐 భాష",
        subtitle: "మీ మానసిక ఆరోగ్య సహచరి",
        welcomeBack: "తిరిగి స్వాగతం",
        clearChat: "🧹 చాట్ క్లియర్ చేయండి",
        deleteHistory: "🗑️ చరిత్ర తొలగించండి",
        logout: "🚪 లాగ్ అవుట్",
        welcomeHeading: "🌱 MindCare AI కి స్వాగతం",
        welcomeDescription: "మీ మనశ్శాంతి కోసం ఒక చిన్న ప్రదేశం.",
        feelingQuestion: "ఈరోజు మీరు ఎలా ఉన్నారు?",
        happy: "😊 సంతోషం",
        sad: "😔 బాధ",
        stressed: "😰 ఒత్తిడి",
        angry: "😡 కోపం",
        messagePlaceholder: "మీ మనసులోని భావాలను పంచుకోండి...",
        send: "పంపండి ➤",
        disclaimer: "🌿 AI మానసిక ఆరోగ్య సహాయం మాత్రమే. ఇది వైద్య చికిత్స కాదు.",
        you: "మీరు",
        detectedEmotion: "గుర్తించిన భావోద్వేగం",

        emotionSad: "బాధ",
        emotionHappy: "సంతోషం",
        emotionStress: "ఒత్తిడి",
        emotionAngry: "కోపం",
        emotionNeutral: "అస్పష్టం",

        thinking: "ఆలోచిస్తున్నాను... ⏳",
        expired: "మీ సెషన్ ముగిసింది. దయచేసి మళ్లీ లాగిన్ చేయండి.",
        tooLong: "దయచేసి 2000 అక్షరాలకు మించకుండా సందేశాన్ని నమోదు చేయండి.",
        processError: "క్షమించండి, మీ సందేశాన్ని ప్రాసెస్ చేయలేకపోయాను.",
        connectionError: "కనెక్ట్ చేయలేకపోయాను. మళ్లీ ప్రయత్నించండి.",
        noResponse: "స్పందన అందలేదు.",
        wait: "దయచేసి ప్రస్తుత అభ్యర్థన పూర్తయ్యే వరకు వేచి ఉండండి.",
        confirmClear: "స్క్రీన్ నుండి చాట్ తొలగించాలా? సేవ్ చేసిన చరిత్ర తొలగించబడదు.",
        confirmDelete: "మీ చాట్ చరిత్రను శాశ్వతంగా తొలగించాలనుకుంటున్నారా?",
        deleted: "చాట్ చరిత్ర విజయవంతంగా తొలగించబడింది 🗑️",
        deleteError: "చాట్ చరిత్రను తొలగించలేకపోయాము.",
        serverError: "సర్వర్‌కు కనెక్ట్ చేయలేకపోయాము.",
        lightMode: "లైట్ మోడ్‌కు మారండి",
        darkMode: "డార్క్ మోడ్‌కు మారండి",
        themeToggle: "డార్క్ మోడ్ మార్చండి",
        languageLabel: "భాషను ఎంచుకోండి",
        messageLabel: "మీ సందేశం",
        moodHappy: "ఈరోజు నేను సంతోషంగా ఉన్నాను.",
        moodSad: "ఈరోజు నేను బాధగా ఉన్నాను.",
        moodStressed: "ఈరోజు నేను ఒత్తిడిగా ఉన్నాను.",
        moodAngry: "ఈరోజు నాకు కోపంగా ఉంది."
    },

    hi: {
        language: "🌐 भाषा",
        subtitle: "आपका मानसिक स्वास्थ्य साथी",
        welcomeBack: "फिर से स्वागत है",
        clearChat: "🧹 चैट साफ़ करें",
        deleteHistory: "🗑️ इतिहास हटाएँ",
        logout: "🚪 लॉग आउट",
        welcomeHeading: "🌱 MindCare AI में आपका स्वागत है",
        welcomeDescription: "आपकी मानसिक शांति के लिए एक छोटी सी जगह।",
        feelingQuestion: "आज आप कैसा महसूस कर रहे हैं?",
        happy: "😊 खुश",
        sad: "😔 उदास",
        stressed: "😰 तनाव",
        angry: "😡 गुस्सा",
        messagePlaceholder: "अपने मन की बात साझा करें...",
        send: "भेजें ➤",
        disclaimer: "🌿 AI मानसिक स्वास्थ्य सहायता, पेशेवर चिकित्सा सेवा नहीं।",
        you: "आप",
        detectedEmotion: "पहचानी गई भावना",

        emotionSad: "उदासी",
        emotionHappy: "खुशी",
        emotionStress: "तनाव",
        emotionAngry: "गुस्सा",
        emotionNeutral: "अस्पष्ट",

        thinking: "सोच रहा हूँ... ⏳",
        expired: "आपका सत्र समाप्त हो गया है। कृपया फिर से लॉगिन करें।",
        tooLong: "कृपया 2000 अक्षरों के भीतर संदेश लिखें।",
        processError: "क्षमा करें, आपका संदेश संसाधित नहीं हो सका।",
        connectionError: "कनेक्ट नहीं हो सका। कृपया फिर प्रयास करें।",
        noResponse: "कोई उत्तर प्राप्त नहीं हुआ।",
        wait: "कृपया वर्तमान अनुरोध पूरा होने तक प्रतीक्षा करें।",
        confirmClear: "स्क्रीन से चैट साफ़ करें? सहेजा गया इतिहास नहीं हटेगा।",
        confirmDelete: "क्या आप अपना चैट इतिहास हमेशा के लिए हटाना चाहते हैं?",
        deleted: "चैट इतिहास सफलतापूर्वक हटा दिया गया 🗑️",
        deleteError: "चैट इतिहास हटाया नहीं जा सका।",
        serverError: "सर्वर से कनेक्ट नहीं हो सका।",
        lightMode: "लाइट मोड पर जाएँ",
        darkMode: "डार्क मोड पर जाएँ",
        themeToggle: "डार्क मोड बदलें",
        languageLabel: "भाषा चुनें",
        messageLabel: "आपका संदेश",
        moodHappy: "आज मैं खुश हूँ।",
        moodSad: "आज मैं उदास हूँ।",
        moodStressed: "आज मैं तनाव महसूस कर रहा हूँ।",
        moodAngry: "आज मुझे गुस्सा आ रहा है।"
    }
};


// ===============================
// CURRENT LANGUAGE
// ===============================

let currentLanguage =
    localStorage.getItem("language") || "en";

if (!["en", "te", "hi"].includes(currentLanguage)) {
    currentLanguage = "en";
}

function t(key) {

    return translations[currentLanguage][key]
        || translations.en[key]
        || key;
}


// ===============================
// APPLY LANGUAGE
// ===============================

function applyLanguage() {

    document.documentElement.lang = currentLanguage;

    localStorage.setItem(
        "language",
        currentLanguage
    );

    const languageSelect =
        document.getElementById("language-select");

    if (languageSelect) {

        languageSelect.value = currentLanguage;

        languageSelect.setAttribute(
            "aria-label",
            t("languageLabel")
        );
    }

    document.querySelectorAll("[data-i18n]")
        .forEach(function (element) {

            const key = element.dataset.i18n;

            element.textContent = t(key);
        });

    document.querySelectorAll("[data-i18n-placeholder]")
        .forEach(function (element) {

            const key = element.dataset.i18nPlaceholder;

            element.placeholder = t(key);
        });

    messageInput.setAttribute(
        "aria-label",
        t("messageLabel")
    );

    const userName = localStorage.getItem("name");

    const welcomeText =
        document.getElementById("welcome-text");

    if (userName && userName !== "undefined") {

        welcomeText.textContent =
            `${t("welcomeBack")}, ${userName}! 👋`;

    } else {

        welcomeText.textContent = t("subtitle");
    }

    updateThemeButton();
}


// ===============================
// CHANGE LANGUAGE
// ===============================

function changeLanguage(language) {

    if (!["en", "te", "hi"].includes(language)) {
        return;
    }

    currentLanguage = language;

    applyLanguage();
}


// ===============================
// DARK MODE
// ===============================

function updateThemeButton() {

    const themeButton =
        document.getElementById("theme-toggle");

    if (!themeButton) {
        return;
    }

    const isDark =
        document.documentElement.getAttribute("data-theme")
        === "dark";

    themeButton.textContent =
        isDark ? "☀️" : "🌙";

    themeButton.title =
        isDark ? t("lightMode") : t("darkMode");

    themeButton.setAttribute(
        "aria-label",
        t("themeToggle")
    );

    themeButton.setAttribute(
        "aria-pressed",
        String(isDark)
    );
}

function applyTheme(theme) {

    const selectedTheme =
        theme === "dark" ? "dark" : "light";

    document.documentElement.setAttribute(
        "data-theme",
        selectedTheme
    );

    localStorage.setItem("theme", selectedTheme);

    updateThemeButton();
}

function toggleTheme() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    applyTheme(
        currentTheme === "dark" ? "light" : "dark"
    );
}

function initializeTheme() {

    applyTheme(
        localStorage.getItem("theme") || "light"
    );
}


// ===============================
// GET CURRENT TIME
// ===============================

function getCurrentTime() {

    const locales = {
        en: "en-IN",
        te: "te-IN",
        hi: "hi-IN"
    };

    return new Date().toLocaleTimeString(
        locales[currentLanguage],
        {
            hour: "2-digit",
            minute: "2-digit"
        }
    );
}


// ===============================
// GET AUTHENTICATION TOKEN
// ===============================

function getToken() {

    const token = localStorage.getItem("token");

    if (!token || token === "undefined" || token === "null") {

        logout();

        return null;
    }

    return token;
}


// ===============================
// HANDLE EXPIRED SESSION
// ===============================

function handleExpiredSession(response) {

    if (response.status === 401) {

        alert(t("expired"));

        logout();

        return true;
    }

    return false;
}


// ===============================
// SCROLL CHAT
// ===============================

function scrollChat() {

    chatBox.scrollTop = chatBox.scrollHeight;
}


// ===============================
// SECURE MESSAGE RENDERING
// ===============================

function appendMessage(
    type,
    message,
    emotion = null,
    time = null
) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message", type);

    const avatar = document.createElement("span");

    avatar.className =
        type === "user" ? "user-avatar" : "bot-avatar";

    avatar.textContent =
        type === "user" ? "👤" : "🤖";

    const content = document.createElement("div");

    const sender = document.createElement("b");

    sender.textContent =
        type === "user" ? t("you") : "MindCare AI";

    if (type === "user") {

        sender.dataset.i18n = "you";
    }

    content.appendChild(sender);

    content.appendChild(document.createElement("br"));


    // ===============================
    // MULTILINGUAL EMOTION DISPLAY
    // ===============================

    if (emotion !== null) {

        const emotionText =
            document.createElement("small");

        const emotionLabel =
            document.createElement("span");

        emotionLabel.dataset.i18n =
            "detectedEmotion";

        emotionLabel.textContent =
            t("detectedEmotion");

        emotionText.appendChild(emotionLabel);

        emotionText.appendChild(
            document.createTextNode(": ")
        );

        const emotionValue =
            document.createElement("span");

        const emotionKeys = new Map([
            ["sad", "emotionSad"],
            ["happy", "emotionHappy"],
            ["stress", "emotionStress"],
            ["angry", "emotionAngry"],
            ["neutral", "emotionNeutral"]
        ]);

        const emotionKey =
            emotionKeys.get(emotion) || "emotionNeutral";

        emotionValue.dataset.i18n =
            emotionKey;

        emotionValue.textContent =
            t(emotionKey);

        emotionText.appendChild(emotionValue);

        content.appendChild(emotionText);

        content.appendChild(
            document.createElement("br")
        );
    }


    // Safe message text

    const messageText = document.createElement("span");

    messageText.textContent = String(message ?? "");

    messageText.style.whiteSpace = "pre-wrap";

    content.appendChild(messageText);


    // Timestamp

    if (time) {

        const timeElement =
            document.createElement("small");

        timeElement.className = "message-time";

        timeElement.textContent = time;

        content.appendChild(timeElement);
    }

    messageDiv.appendChild(avatar);

    messageDiv.appendChild(content);

    chatBox.appendChild(messageDiv);

    scrollChat();

    return messageDiv;
}


// ===============================
// SEND MESSAGE
// ===============================

async function sendMessage() {

    if (isBusy) {
        return;
    }

    const message = messageInput.value.trim();

    if (!message) {
        return;
    }

    if (message.length > MAX_MESSAGE_LENGTH) {

        alert(t("tooLong"));

        return;
    }

    const token = getToken();

    if (!token) {
        return;
    }

    isBusy = true;

    const sendButton =
        document.getElementById("send-btn");

    sendButton.disabled = true;

    const requestLanguage = currentLanguage;

    appendMessage(
        "user",
        message,
        null,
        getCurrentTime()
    );

    messageInput.value = "";

    const typingMessage = appendMessage(
        "bot",
        t("thinking")
    );

    typingMessage.id = "typing-message";

    try {

        const response = await fetch(
            `${API_BASE_URL}/chat/analyze`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },

                body: JSON.stringify({
                    message: message,
                    language: requestLanguage
                })
            }
        );

        typingMessage.remove();

        if (handleExpiredSession(response)) {
            return;
        }

        if (!response.ok) {

            appendMessage(
                "bot",
                t("processError"),
                null,
                getCurrentTime()
            );

            return;
        }

        const data = await response.json();

        appendMessage(
            "bot",
            data.reply || t("noResponse"),
            data.emotion || "neutral",
            getCurrentTime()
        );

    } catch (error) {

        typingMessage.remove();

        appendMessage(
            "bot",
            t("connectionError"),
            null,
            getCurrentTime()
        );

        console.error("Chat request failed.");

    } finally {

        typingMessage.remove();

        isBusy = false;

        sendButton.disabled = false;

        messageInput.focus();
    }
}


// ===============================
// LOGOUT
// ===============================

function logout() {

    localStorage.removeItem("token");

    localStorage.removeItem("email");

    localStorage.removeItem("name");

    // Preserve theme and language

    window.location.replace("login.html");
}


// ===============================
// ENTER KEY
// ===============================

messageInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter" && !event.isComposing) {

            event.preventDefault();

            sendMessage();
        }
    }
);


// ===============================
// LOAD CHAT HISTORY
// ===============================

async function loadChatHistory() {

    if (isBusy) {
        return;
    }

    const token = getToken();

    if (!token) {
        return;
    }

    isBusy = true;

    try {

        const response = await fetch(
            `${API_BASE_URL}/chat/history`,
            {
                method: "GET",

                headers: {
                    "Authorization": "Bearer " + token
                },

                cache: "no-store"
            }
        );

        if (handleExpiredSession(response)) {
            return;
        }

        if (!response.ok) {

            console.error("Unable to load chat history.");

            return;
        }

        const history = await response.json();

        if (!Array.isArray(history)) {

            console.error("Invalid history response.");

            return;
        }

        resetChatScreen();

        [...history].reverse().forEach(function (chat) {

            appendMessage(
                "user",
                chat.message
            );

            appendMessage(
                "bot",
                chat.reply,
                chat.emotion || "neutral"
            );
        });

        scrollChat();

    } catch (error) {

        console.error("Chat history request failed.");

    } finally {

        isBusy = false;
    }
}


// ===============================
// MULTILINGUAL MOOD BUTTONS
// ===============================

function selectMood(mood) {

    if (isBusy) {
        return;
    }

    const moodMap = {
        "I am feeling happy today.": "moodHappy",
        "I am feeling sad today.": "moodSad",
        "I am feeling stressed today.": "moodStressed",
        "I am feeling angry today.": "moodAngry"
    };

    const moodKey = moodMap[mood];

    messageInput.value =
        moodKey ? t(moodKey) : mood;

    sendMessage();
}


// ===============================
// RESET CHAT SCREEN
// ===============================

function resetChatScreen() {

    chatBox.replaceChildren(
        welcomeTemplate.cloneNode(true)
    );

    applyLanguage();
}


// ===============================
// CLEAR CHAT FROM SCREEN
// ===============================

function clearChat() {

    if (isBusy) {

        alert(t("wait"));

        return;
    }

    const confirmClear = confirm(
        t("confirmClear")
    );

    if (!confirmClear) {
        return;
    }

    resetChatScreen();
}


// ===============================
// DELETE CHAT HISTORY
// ===============================

async function deleteHistory() {

    if (isBusy) {

        alert(t("wait"));

        return;
    }

    const confirmDelete = confirm(
        t("confirmDelete")
    );

    if (!confirmDelete) {
        return;
    }

    const token = getToken();

    if (!token) {
        return;
    }

    isBusy = true;

    try {

        const response = await fetch(
            `${API_BASE_URL}/chat/history`,
            {
                method: "DELETE",

                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (handleExpiredSession(response)) {
            return;
        }

        if (response.ok) {

            resetChatScreen();

            alert(t("deleted"));

        } else {

            alert(t("deleteError"));
        }

    } catch (error) {

        console.error("Delete history request failed.");

        alert(t("serverError"));

    } finally {

        isBusy = false;
    }
}


// ===============================
// INITIALIZE PAGE
// ===============================

initializeTheme();

applyLanguage();

loadChatHistory();
// Voice privacy translations

translations.en.voicePrivacy =
    "🎙️ Voice input may use your browser's online speech recognition service. Review the recognized text before sending.";

translations.te.voicePrivacy =
    "🎙️ వాయిస్ ఇన్‌పుట్ కోసం బ్రౌజర్ ఆన్‌లైన్ స్పీచ్ రికగ్నిషన్ సేవను ఉపయోగించవచ్చు. పంపే ముందు సందేశాన్ని పరిశీలించండి.";

translations.hi.voicePrivacy =
    "🎙️ वॉइस इनपुट के लिए ब्राउज़र की ऑनलाइन स्पीच रिकग्निशन सेवा का उपयोग हो सकता है। भेजने से पहले संदेश की जाँच करें.";

applyLanguage();

// ===============================
// VOICE INPUT TRANSLATIONS
// ===============================

Object.assign(translations.en, {
    voiceStart: "Start voice input",
    voiceStop: "Stop voice input",
    voiceListening: "🎙️ Listening... Speak now.",
    voiceSuccess: "Voice captured. Review before sending.",
    voiceUnsupported: "Voice input is not supported in this browser.",
    voicePermission: "Please allow microphone permission.",
    voiceNoSpeech: "No speech detected. Try again.",
    voiceError: "Voice recognition failed. Try again.",
    voiceStopped: "Voice input stopped."
});

Object.assign(translations.te, {
    voiceStart: "వాయిస్ ఇన్‌పుట్ ప్రారంభించండి",
    voiceStop: "వాయిస్ ఇన్‌పుట్ ఆపండి",
    voiceListening: "🎙️ వింటున్నాను... మాట్లాడండి.",
    voiceSuccess: "మీ సందేశం సిద్ధంగా ఉంది. పంపే ముందు పరిశీలించండి.",
    voiceUnsupported: "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు.",
    voicePermission: "మైక్రోఫోన్ అనుమతి ఇవ్వండి.",
    voiceNoSpeech: "మాటలు గుర్తించబడలేదు. మళ్లీ ప్రయత్నించండి.",
    voiceError: "వాయిస్ గుర్తింపు విఫలమైంది.",
    voiceStopped: "వాయిస్ ఇన్‌పుట్ ఆపబడింది."
});

Object.assign(translations.hi, {
    voiceStart: "वॉइस इनपुट शुरू करें",
    voiceStop: "वॉइस इनपुट बंद करें",
    voiceListening: "🎙️ सुन रहा हूँ... बोलिए।",
    voiceSuccess: "संदेश तैयार है। भेजने से पहले जाँच करें।",
    voiceUnsupported: "इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है।",
    voicePermission: "कृपया माइक्रोफ़ोन की अनुमति दें।",
    voiceNoSpeech: "कोई आवाज़ नहीं मिली। फिर प्रयास करें।",
    voiceError: "वॉइस पहचान विफल रही।",
    voiceStopped: "वॉइस इनपुट बंद हो गया।"
});


// ===============================
// VOICE INPUT CONFIGURATION
// ===============================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

const micButton =
    document.getElementById("mic-btn");

const voiceStatus =
    document.getElementById("voice-status");

const voiceSendButton =
    document.getElementById("send-btn");

const speechLanguages = {
    en: "en-IN",
    te: "te-IN",
    hi: "hi-IN"
};

let recognition = null;
let isRecording = false;
let voiceTimer = null;
let voiceStatusKey = "";


// ===============================
// DISPLAY VOICE STATUS
// ===============================

function setVoiceStatus(key, type = "") {

    voiceStatusKey = key;

    voiceStatus.textContent =
        key ? t(key) : "";

    voiceStatus.className =
        "voice-status" + (type ? " " + type : "");
}


// ===============================
// UPDATE MICROPHONE BUTTON
// ===============================

function updateVoiceButton() {

    micButton.disabled = !SpeechRecognition;

    micButton.textContent =
        isRecording ? "⏹️" : "🎙️";

    micButton.classList.toggle(
        "recording",
        isRecording
    );

    micButton.title =
        t(isRecording ? "voiceStop" : "voiceStart");

    micButton.setAttribute(
        "aria-label",
        micButton.title
    );

    micButton.setAttribute(
        "aria-pressed",
        String(isRecording)
    );
}


// ===============================
// RESET VOICE INPUT
// ===============================

function resetVoiceInput() {

    clearTimeout(voiceTimer);

    voiceTimer = null;
    recognition = null;
    isRecording = false;

    messageInput.readOnly = false;

    voiceSendButton.disabled = isBusy;

    updateVoiceButton();
}


// ===============================
// START AND STOP VOICE INPUT
// ===============================

function toggleVoiceInput() {

    if (!SpeechRecognition) {

        setVoiceStatus(
            "voiceUnsupported",
            "error"
        );

        return;
    }

    if (isRecording && recognition) {

        cancelVoiceInput();

        return;
    }

    if (isBusy) {

        alert(t("wait"));

        return;
    }

    startVoiceInput();
}


// ===============================
// START SPEECH RECOGNITION
// ===============================

function startVoiceInput() {

    if (isRecording || isBusy) {
        return;
    }

    const existingText =
        messageInput.value.trim();

    let speechCaptured = false;
    let errorOccurred = false;

    try {

        const session = new SpeechRecognition();

        recognition = session;

        session.lang =
            speechLanguages[currentLanguage] || "en-IN";

        session.continuous = false;
        session.interimResults = false;
        session.maxAlternatives = 1;

        isRecording = true;

        messageInput.readOnly = true;
        voiceSendButton.disabled = true;

        updateVoiceButton();

        setVoiceStatus(
            "voiceListening",
            "listening"
        );


        // Receive recognized speech

        session.onresult = function (event) {

            if (recognition !== session) {
                return;
            }

            const transcript =
                Array.from(event.results)
                    .filter(result => result.isFinal)
                    .map(result => result[0].transcript)
                    .join(" ")
                    .trim();

            if (!transcript) {
                return;
            }

            messageInput.value =
                [existingText, transcript]
                    .filter(Boolean)
                    .join(" ")
                    .slice(0, MAX_MESSAGE_LENGTH);

            speechCaptured = true;
        };


        // Handle microphone errors

        session.onerror = function (event) {
            if (recognition !== session) {
                return;
            }

            errorOccurred = true;

            if (
                event.error === "not-allowed" ||
                event.error === "service-not-allowed"
            ) {

                setVoiceStatus(
                    "voicePermission",
                    "error"
                );

            } else if (event.error === "no-speech") {

                setVoiceStatus(
                    "voiceNoSpeech",
                    "error"
                );

            } else {

                setVoiceStatus(
                    "voiceError",
                    "error"
                );
            }

            resetVoiceInput();

            try {
                session.abort();
            } catch (error) {
                // Session already ended
            }
        };


        // Recognition completed

        session.onend = function () {

            if (recognition !== session) {
                return;
            }

            resetVoiceInput();

            if (!errorOccurred) {

                setVoiceStatus(
                    speechCaptured
                        ? "voiceSuccess"
                        : "voiceNoSpeech",

                    speechCaptured
                        ? "success"
                        : "error"
                );
            }

            messageInput.focus();
        };


        session.start();


        // Stop after 30 seconds

        voiceTimer = setTimeout(function () {

            if (recognition === session) {
                cancelVoiceInput();
            }

        }, 30000);

    } catch (error) {

        resetVoiceInput();

        setVoiceStatus(
            "voiceError",
            "error"
        );
    }
}


// ===============================
// CANCEL VOICE INPUT
// ===============================

function cancelVoiceInput() {

    if (!recognition) {
        return;
    }

    const session = recognition;

    resetVoiceInput();

    try {

        session.abort();

    } catch (error) {
        // Recognition already stopped
    }

    setVoiceStatus("voiceStopped");
}


// ===============================
// LANGUAGE CHANGE
// ===============================

const previousChangeLanguage = changeLanguage;

changeLanguage = function (language) {

    cancelVoiceInput();

    previousChangeLanguage(language);

    updateVoiceButton();

    if (voiceStatusKey) {

        voiceStatus.textContent =
            t(voiceStatusKey);
    }
};


// ===============================
// PREVENT SENDING WHILE RECORDING
// ===============================

const previousSendMessage = sendMessage;

sendMessage = async function () {

    if (isRecording) {
        return;
    }

    await previousSendMessage();

    updateVoiceButton();
};


// ===============================
// CANCEL RECORDING ON MOOD SELECTION
// ===============================

const previousSelectMood = selectMood;

selectMood = function (mood) {

    cancelVoiceInput();

    previousSelectMood(mood);
};


// ===============================
// CANCEL RECORDING ON CLEAR CHAT
// ===============================

const previousClearChat = clearChat;

clearChat = function () {

    cancelVoiceInput();

    previousClearChat();
};


// ===============================
// CANCEL RECORDING ON DELETE HISTORY
// ===============================

const previousDeleteHistory = deleteHistory;

deleteHistory = async function () {

    cancelVoiceInput();

    await previousDeleteHistory();
};


// ===============================
// CANCEL RECORDING ON LOGOUT
// ===============================

const previousLogout = logout;

logout = function () {

    cancelVoiceInput();

    previousLogout();
};


// ===============================
// STOP WHEN LEAVING THE PAGE
// ===============================

window.addEventListener(
    "pagehide",
    cancelVoiceInput
);

document.addEventListener(
    "visibilitychange",
    function () {

        if (document.hidden) {
            cancelVoiceInput();
        }
    }
);


// ===============================
// INITIALIZE VOICE INPUT
// ===============================

function initializeVoiceInput() {

    applyLanguage();

    updateVoiceButton();

    if (!SpeechRecognition) {

        setVoiceStatus(
            "voiceUnsupported",
            "error"
        );
    }
}

initializeVoiceInput();
