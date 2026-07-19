async function loadNotifications() {

    const list = document.getElementById("notificationList");

    try {

        const response = await fetch(
            "https://aegis-ai-backend-6st7.onrender.com/emergency"
        );

        const reports = await response.json();

        list.innerHTML = "";

        if (reports.length === 0) {

            list.innerHTML =
                "<h2>No emergency notifications</h2>";

            return;

        }

        reports.reverse().forEach(report => {

            let type = "info";
            let icon = "fa-circle-info";

            const severity = report.severity.toLowerCase();

            if (
                severity === "high" ||
                severity === "critical"
            ) {

                type = "emergency";
                icon = "fa-triangle-exclamation";

            }

            else if (severity === "medium") {

                type = "warning";
                icon = "fa-cloud-bolt";

            }

            else {

                type = "success";
                icon = "fa-circle-check";

            }

            list.innerHTML += `

            <div class="notification-card ${type}">

                <i class="fa-solid ${icon}"></i>

                <div>

                    <h3>
                        ${report.incident_type}
                    </h3>

                    <p>
                        📍 ${report.location}
                        <br>
                        ${report.description}
                    </p>

                    <span>
                        Status: ${report.status}
                    </span>

                </div>

            </div>

            `;

        });

    }

    catch (error) {

        console.error(error);

        list.innerHTML =
            "<h3>Backend not connected</h3>";

    }

}

loadNotifications();