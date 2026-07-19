document.querySelector("form").addEventListener("submit", async function (e) {

    e.preventDefault();

    const name = document.querySelector(
        'input[placeholder="Full Name"]'
    ).value;

    const email = document.querySelector(
        'input[type="email"]'
    ).value;

    const password = document.querySelector(
        'input[type="password"]'
    ).value;

    const phone = document.querySelector(
        'input[type="tel"]'
    ).value;

    try {

        const response = await fetch(
            `https://aegis-ai-backend-6st7.onrender.com/signup?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}&phone=${encodeURIComponent(phone)}`,
            {
                method: "POST",
                headers: {
                    "accept": "application/json"
                }
            }
        );

        const data = await response.json();

        if (response.ok) {

            alert("Account created successfully");

            window.location.href = "login.html";

        } else {

            alert(data.detail);

        }

    }

    catch (error) {

        console.error(error);

        alert("Backend not connected");

    }

});