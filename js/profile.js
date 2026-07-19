const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "login.html";
}

async function loadProfile() {

    try {

        const response = await fetch(
            `https://aegis-ai-backend-6st7.onrender.com/profile/${encodeURIComponent(user.email)}`
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.detail || "Unable to load profile");
            return;
        }

        document.getElementById("profileName").textContent =
            data.name;

        document.getElementById("profileRole").textContent =
            data.role;

        document.getElementById("name").textContent =
            data.name;

        document.getElementById("email").textContent =
            data.email;

        document.getElementById("phone").textContent =
            data.phone || "Not Available";

        document.getElementById("role").textContent =
            data.role;

    }

    catch (error) {

        console.error(error);

        alert("Backend not connected");

    }

}

loadProfile();