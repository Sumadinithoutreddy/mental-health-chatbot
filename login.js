// ===============================
// API CONFIGURATION
// ===============================

const API_BASE_URL =
    ["localhost", "127.0.0.1"].includes(window.location.hostname)
        ? "http://127.0.0.1:8000"
        : "https://mindcare-ai-backend-1z32.onrender.com";


// ===============================
// MULTILINGUAL LOGIN ALERTS
// ===============================

const loginAlerts = {

    en: {
        required: "Please enter email and password.",
        invalid: "Invalid email or password.",
        noToken: "Login failed: No valid token received.",
        success: "Login Successful.",
        connection: "Unable to connect to the server.",
        rateLimit: "Too many login attempts. Please try again later.",
        serverError: "Login failed. Please try again later."
    },

    te: {
        required: "దయచేసి ఇమెయిల్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.",
        invalid: "ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పుగా ఉంది.",
        noToken: "లాగిన్ విఫలమైంది. సరైన టోకెన్ అందలేదు.",
        success: "లాగిన్ విజయవంతమైంది.",
        connection: "సర్వర్‌కు కనెక్ట్ చేయలేకపోయాము.",
        rateLimit: "చాలాసార్లు లాగిన్ చేయడానికి ప్రయత్నించారు. దయచేసి కొంతసేపటి తర్వాత ప్రయత్నించండి.",
        serverError: "లాగిన్ విఫలమైంది. దయచేసి తర్వాత ప్రయత్నించండి."
    },

    hi: {
        required: "कृपया ईमेल और पासवर्ड दर्ज करें।",
        invalid: "ईमेल या पासवर्ड गलत है।",
        noToken: "लॉगिन विफल रहा। मान्य टोकन प्राप्त नहीं हुआ।",
        success: "लॉगिन सफल रहा।",
        connection: "सर्वर से कनेक्ट नहीं हो सका।",
        rateLimit: "बहुत अधिक लॉगिन प्रयास। कृपया कुछ समय बाद प्रयास करें।",
        serverError: "लॉगिन विफल रहा। कृपया बाद में प्रयास करें।"
    }
};


// ===============================
// GET TRANSLATED ALERT
// ===============================

function getLoginAlert(key) {

    const language =
        localStorage.getItem("language") || "en";

    const messages =
        loginAlerts[language] || loginAlerts.en;

    return messages[key] || loginAlerts.en[key];
}


// ===============================
// PREVENT MULTIPLE LOGIN REQUESTS
// ===============================

let isLoggingIn = false;


// ===============================
// LOGIN FUNCTION
// ===============================

async function login() {

    if (isLoggingIn) {
        return;
    }

    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value;

    if (!email || !password) {

        alert(getLoginAlert("required"));

        return;
    }

    isLoggingIn = true;

    const loginButton =
        document.querySelector('button[onclick="login()"]');

    if (loginButton) {
        loginButton.disabled = true;
    }

    try {

        const response = await fetch(
            `${API_BASE_URL}/auth/login`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: email,
                    password: password
                })
            }
        );

        // Rate limiting

        if (response.status === 429) {

            alert(getLoginAlert("rateLimit"));

            return;
        }

        // Invalid credentials

        if (response.status === 401) {

            alert(getLoginAlert("invalid"));

            return;
        }

        // Other errors

        if (!response.ok) {

            alert(getLoginAlert("serverError"));

            return;
        }

        const data = await response.json();

        const token =
            data.access_token || data.token;

        if (typeof token !== "string" || !token.trim()) {

            alert(getLoginAlert("noToken"));

            return;
        }

        // Save authenticated user

        localStorage.setItem("token", token);

        localStorage.setItem("email", email);

        localStorage.setItem(
            "name",
            data.name || email
        );

        alert(getLoginAlert("success"));

        window.location.href = "index.html";

    } catch (error) {

        console.error("Login request failed.");

        alert(getLoginAlert("connection"));

    } finally {

        isLoggingIn = false;

        if (loginButton) {
            loginButton.disabled = false;
        }
    }
}


// ===============================
// ENTER KEY LOGIN
// ===============================

document.getElementById("email")
    .addEventListener("keydown", function (event) {

        if (event.key === "Enter" && !event.isComposing) {

            event.preventDefault();

            document.getElementById("password").focus();
        }
    });

document.getElementById("password")
    .addEventListener("keydown", function (event) {

        if (event.key === "Enter" && !event.isComposing) {

            event.preventDefault();

            login();
        }
    });