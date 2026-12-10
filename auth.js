// ===============================
// API CONFIGURATION
// ===============================

const API_BASE_URL =
    ["localhost", "127.0.0.1"].includes(window.location.hostname)
        ? "http://127.0.0.1:8000"
        : "https://mindcare-ai-backend-1z32.onrender.com";


// ===============================
// MULTILINGUAL REGISTRATION ALERTS
// ===============================

const registerAlerts = {

    en: {
        required: "Please fill in all fields.",
        invalidEmail: "Please enter a valid email address.",
        success: "Registration successful! 🎉",
        duplicate: "An account with this email already exists.",
        failed: "Registration failed. Please try again.",
        invalidData: "Please check your registration details.",
        connection: "Unable to connect to the server.",
        rateLimit: "Too many registration attempts. Please try again later."
    },

    te: {
        required: "దయచేసి అన్ని వివరాలను నమోదు చేయండి.",
        invalidEmail: "దయచేసి సరైన ఇమెయిల్ చిరునామాను నమోదు చేయండి.",
        success: "రిజిస్ట్రేషన్ విజయవంతమైంది! 🎉",
        duplicate: "ఈ ఇమెయిల్‌తో ఇప్పటికే ఖాతా ఉంది.",
        failed: "రిజిస్ట్రేషన్ విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి.",
        invalidData: "దయచేసి మీ రిజిస్ట్రేషన్ వివరాలను తనిఖీ చేయండి.",
        connection: "సర్వర్‌కు కనెక్ట్ చేయలేకపోయాము.",
        rateLimit: "చాలాసార్లు రిజిస్ట్రేషన్ చేయడానికి ప్రయత్నించారు. కొంతసేపటి తర్వాత ప్రయత్నించండి."
    },

    hi: {
        required: "कृपया सभी विवरण भरें।",
        invalidEmail: "कृपया एक मान्य ईमेल पता दर्ज करें।",
        success: "पंजीकरण सफल रहा! 🎉",
        duplicate: "इस ईमेल से पहले से एक खाता मौजूद है।",
        failed: "पंजीकरण विफल रहा। कृपया फिर प्रयास करें।",
        invalidData: "कृपया अपने पंजीकरण विवरण जाँचें।",
        connection: "सर्वर से कनेक्ट नहीं हो सका।",
        rateLimit: "बहुत अधिक पंजीकरण प्रयास। कृपया कुछ समय बाद प्रयास करें।"
    }
};


// ===============================
// GET TRANSLATED ALERT
// ===============================

function getRegisterAlert(key) {

    const language =
        localStorage.getItem("language") || "en";

    const messages =
        registerAlerts[language] || registerAlerts.en;

    return messages[key] || registerAlerts.en[key];
}


// ===============================
// PREVENT MULTIPLE REQUESTS
// ===============================

let isRegistering = false;


// ===============================
// REGISTER FUNCTION
// ===============================

async function register() {

    if (isRegistering) {
        return;
    }

    const nameInput =
        document.getElementById("name");

    const emailInput =
        document.getElementById("email");

    const passwordInput =
        document.getElementById("password");

    const name = nameInput.value.trim();

    const email = emailInput.value.trim();

    const password = passwordInput.value;

    // Validate required fields

    if (!name || !email || !password) {

        alert(getRegisterAlert("required"));

        return;
    }

    // Validate email

    if (!emailInput.checkValidity()) {

        alert(getRegisterAlert("invalidEmail"));

        emailInput.focus();

        return;
    }

    isRegistering = true;

    const registerButton =
        document.querySelector('button[onclick="register()"]');

    if (registerButton) {

        registerButton.disabled = true;
    }

    try {

        const response = await fetch(
            `${API_BASE_URL}/auth/register`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password
                })
            }
        );

        // Rate limiting

        if (response.status === 429) {

            alert(getRegisterAlert("rateLimit"));

            return;
        }

        // Duplicate email

        if (response.status === 409) {

            alert(getRegisterAlert("duplicate"));

            return;
        }

        // Invalid registration details

        if (response.status === 422 ||
            response.status === 400) {

            alert(getRegisterAlert("invalidData"));

            return;
        }

        // Successful registration

        if (response.ok) {

            alert(getRegisterAlert("success"));

            window.location.href = "login.html";

        } else {

            alert(getRegisterAlert("failed"));
        }

    } catch (error) {

        console.error("Registration request failed.");

        alert(getRegisterAlert("connection"));

    } finally {

        isRegistering = false;

        if (registerButton) {

            registerButton.disabled = false;
        }
    }
}


// ===============================
// ENTER KEY SUPPORT
// ===============================

document.getElementById("name")
    .addEventListener("keydown", function (event) {

        if (event.key === "Enter" && !event.isComposing) {

            event.preventDefault();

            document.getElementById("email").focus();
        }
    });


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

            register();
        }
    });