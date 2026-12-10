// ===============================
// CONFIGURATION
// ===============================

const API_BASE_URL = "https://mindcare-ai-backend-1z32.onrender.com";

const MAX_MESSAGE_LENGTH = 2000;

let isBusy = false;

const chatBox = document.getElementById("chat-box");

const messageInput = document.getElementById("message");

const welcomeTemplate =
    chatBox.querySelector(".welcome-message").cloneNode(true);

messageInput.maxLength = MAX_MESSAGE_LENGTH;


// ===============================
// DARK MODE
// ===============================

function applyTheme(theme) {

    const selectedTheme =
        theme === "dark" ? "dark" : "light";

    document.documentElement.setAttribute(
        "data-theme",
        selectedTheme
    );

    localStorage.setItem("theme", selectedTheme);

    const themeButton =
        document.getElementById("theme-toggle");

    if (themeButton) {

        const isDark = selectedTheme === "dark";

        themeButton.textContent =
            isDark ? "☀️" : "🌙";

        themeButton.title =
            isDark
                ? "Switch to Light Mode"
                : "Switch to Dark Mode";

        themeButton.setAttribute(
            "aria-label",
            "Toggle dark mode"
        );

        themeButton.setAttribute(
            "aria-pressed",
            String(isDark)
        );
    }
}


// ===============================
// TOGGLE THEME
// ===============================

function toggleTheme() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
}


// ===============================
// RESTORE SAVED THEME
// ===============================

function initializeTheme() {

    const savedTheme =
        localStorage.getItem("theme") || "light";

    applyTheme(savedTheme);
}


// ===============================
// GET CURRENT TIME
// ===============================

function getCurrentTime() {

    return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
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

        alert("Your session has expired. Please login again.");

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

    // Avatar

    const avatar = document.createElement("span");

    avatar.className =
        type === "user" ? "user-avatar" : "bot-avatar";

    avatar.textContent =
        type === "user" ? "👤" : "🤖";

    // Message content

    const content = document.createElement("div");

    const sender = document.createElement("b");

    sender.textContent =
        type === "user" ? "You" : "MindCare AI";

    content.appendChild(sender);

    content.appendChild(document.createElement("br"));

    // Emotion

    if (emotion !== null) {

        const emotionText = document.createElement("small");

        emotionText.textContent =
            "Detected Emotion: " + emotion;

        content.appendChild(emotionText);

        content.appendChild(document.createElement("br"));
    }

    // Safe message text

    const messageText = document.createElement("span");

    messageText.textContent = String(message ?? "");

    messageText.style.whiteSpace = "pre-wrap";

    content.appendChild(messageText);

    // Timestamp

    if (time) {

        const timeElement = document.createElement("small");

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

        alert("Please enter a message below 2000 characters.");

        return;
    }

    const token = getToken();

    if (!token) {
        return;
    }

    isBusy = true;

    const sendButton =
        document.querySelector(".input-area button");

    sendButton.disabled = true;

    // Display user message

    appendMessage(
        "user",
        message,
        null,
        getCurrentTime()
    );

    messageInput.value = "";

    // Typing indicator

    const typingMessage = appendMessage(
        "bot",
        "Thinking... ⏳"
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
                    message: message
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
                "Sorry, I could not process your message.",
                null,
                getCurrentTime()
            );

            return;
        }

        const data = await response.json();

        appendMessage(
            "bot",
            data.reply || "No response received.",
            data.emotion || "neutral",
            getCurrentTime()
        );

    } catch (error) {

        typingMessage.remove();

        appendMessage(
            "bot",
            "Unable to connect. Please try again.",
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

    // Keep the saved theme after logout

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
// MOOD BUTTONS
// ===============================

function selectMood(mood) {

    if (isBusy) {
        return;
    }

    messageInput.value = mood;

    sendMessage();
}


// ===============================
// RESET CHAT SCREEN
// ===============================

function resetChatScreen() {

    chatBox.replaceChildren(
        welcomeTemplate.cloneNode(true)
    );
}


// ===============================
// CLEAR CHAT FROM SCREEN
// ===============================

function clearChat() {

    if (isBusy) {

        alert("Please wait for the current request to finish.");

        return;
    }

    const confirmClear = confirm(
        "Clear conversations from the screen? Saved history will not be deleted."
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

        alert("Please wait for the current request to finish.");

        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to permanently delete your chat history?"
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

            alert("Chat history deleted successfully 🗑️");

        } else {

            alert("Unable to delete chat history.");
        }

    } catch (error) {

        console.error("Delete history request failed.");

        alert("Unable to connect to the server.");

    } finally {

        isBusy = false;
    }
}


// ===============================
// INITIALIZE PAGE
// ===============================

initializeTheme();

loadChatHistory();