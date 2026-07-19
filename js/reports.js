async function loadReports() {

    try {

        const response = await fetch(
            "https://aegis-ai-backend-6st7.onrender.com/emergency"
        );

        const reports = await response.json();

        const container = document.getElementById("reportsContainer");

        const search =
            document.getElementById("searchInput").value.toLowerCase();

        const severity =
            document.getElementById("severityFilter").value;

        const filtered = reports.filter(report => {

            const matchSearch =
                report.incident_type.toLowerCase().includes(search) ||
                report.location.toLowerCase().includes(search);

            const matchSeverity =
                severity === "All" ||
                report.severity === severity;

            return matchSearch && matchSeverity;

        });

        container.innerHTML = "";

        if (filtered.length === 0) {

            container.innerHTML = `
            <div class="empty">
                <h2>No Reports Found</h2>
            </div>`;

            return;

        }

        filtered.forEach(report => {

            container.innerHTML += `

            <div class="report-card">

                <h3>${report.incident_type}</h3>

                <p><b>📍 Location:</b> ${report.location}</p>

                <p>
                    <b>Severity:</b>
                    <span class="severity ${report.severity.toLowerCase()}">
                        ${report.severity}
                    </span>
                </p>

                <p><b>Status:</b> ${report.status}</p>

                <p>${report.description}</p>

            </div>`;

        });

    }

    catch (error) {

        console.error(error);

        alert("Backend not connected");

    }

}

loadReports();

document.getElementById("searchInput")
    .addEventListener("keyup", loadReports);

document.getElementById("severityFilter")
    .addEventListener("change", loadReports);