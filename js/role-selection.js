// ================= ROLE SELECTION =================

const roleCards = document.querySelectorAll(".role-card");

roleCards.forEach(card => {

    card.addEventListener("click", function () {

        const role = this.getAttribute("data-role");

        // Save selected role
        localStorage.setItem("userRole", role);

        // Success message
        alert(role + " selected successfully!");

        // Redirect to dashboard
        window.location.href = "dashboard.html";

    });

});

// Also allow button click
document.querySelectorAll(".role-card button").forEach(button => {

    button.addEventListener("click", function (e) {

        e.stopPropagation();

        const role = this.parentElement.getAttribute("data-role");

        localStorage.setItem("userRole", role);

        alert(role + " selected successfully!");

        window.location.href = "dashboard.html";

    });

});