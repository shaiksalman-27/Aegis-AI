async function loadGovernmentData() {

    try {

        const response = await fetch(
            "https://aegis-ai-backend-6st7.onrender.com/emergency"
        );

        const reports = await response.json();

        document.getElementById("activeReports").textContent = reports.length;

    } catch (error) {

        console.error("Error loading government data:", error);

        document.getElementById("activeReports").textContent = "0";

    }

}

loadGovernmentData();