document.getElementById("sosBtn").addEventListener("click", async () => {

    const loc = prompt("Your location:");

    if (!loc) return;

    try {

        const response = await fetch(

            `https://aegis-ai-backend-6st7.onrender.com/emergency?incident_type=SOS&location=${encodeURIComponent(loc)}&severity=Critical&description=SOS%20triggered`,

            {
                method: "POST"
            }

        );

        if (response.ok) {

            alert("🚨 SOS sent — Help has been notified.");

            if (typeof loadReports === "function") {
                loadReports();
            }

            if (typeof loadMapMarkers === "function") {
                loadMapMarkers();
            }

        } else {

            const data = await response.json();
            alert(data.detail || "Failed to send SOS.");

        }

    } catch (error) {

        console.error(error);
        alert("Backend not connected");

    }

});