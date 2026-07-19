document.querySelector("form").addEventListener("submit", async function (e) {

    e.preventDefault();

    const email = document.querySelector(
        'input[type="email"]'
    ).value;

    const password = document.querySelector(
        'input[type="password"]'
    ).value;

    try {

        const response = await fetch(
            `https://aegis-ai-backend-6st7.onrender.com/login?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`,
            {
                method: "POST",
                headers: {
                    "accept": "application/json"
                }
            }
        );

        const data = await response.json();

        if (response.ok) {

            localStorage.setItem(
                "user",
                JSON.stringify(data)
            );

            alert("Login Successful");

            window.location.href = "dashboard.html";

        } else {

            alert(data.detail);

        }

    } catch (error) {

        alert("Backend not connected");

        console.error(error);

    }

});