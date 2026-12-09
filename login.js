async function login() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
        alert("Please enter email and password");
        return;
    }

    try {

        const response = await fetch(
            "https://mindcare-ai-backend-1z32.onrender.com/auth/login",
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

        const data = await response.json();

        if (!response.ok) {
            alert("Invalid Email or Password");
            return;
        }

        const token = data.access_token || data.token;

        if (typeof token !== "string" || !token.trim()) {
            alert("Login failed: No valid token received");
            return;
        }

        localStorage.setItem("token", token);
        localStorage.setItem("email", email);
        localStorage.setItem("name", data.name || email);

        alert("Login Successful");

        window.location.href = "index.html";

    } catch (error) {

        console.error("Login error:", error);

        alert("Unable to connect to the server");
    }
}