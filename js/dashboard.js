// ================= USER =================

const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "login.html";
}

document.getElementById("welcomeUser").innerHTML =
`Welcome, ${user.name}`;


// ================= LOGOUT =================

function logoutUser() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}


// ================= EMERGENCY REPORT =================

document
.getElementById("emergencyForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const incident_type =
        document.getElementById("incidentType").value;

    const location =
        document.getElementById("incidentLocation").value;

    const severity =
        document.getElementById("incidentSeverity").value;

    const description =
        document.getElementById("incidentDescription").value;


    try{

        const response = await fetch(
`https://aegis-ai-backend-6st7.onrender.com/emergency?incident_type=${encodeURIComponent(incident_type)}&location=${encodeURIComponent(location)}&severity=${encodeURIComponent(severity)}&description=${encodeURIComponent(description)}`,
{
    method:"POST"
});


        const data = await response.json();


        if(response.ok){

            alert("Emergency Report Submitted");

            document.getElementById("emergencyForm").reset();

            loadReports();

            loadMapMarkers();

        }
        else{

            alert(data.detail);

        }


    }catch(error){

        alert("Backend not running");

    }

});



// ================= UPDATE STATISTICS =================

function updateStats(reports){


    document.querySelector(".stats").innerHTML = `


    <div class="stat-card">

        <i class="fa-solid fa-triangle-exclamation"></i>

        <h2>${reports.length}</h2>

        <p>Total Emergencies</p>

    </div>



    <div class="stat-card">

        <i class="fa-solid fa-fire"></i>

        <h2>
        ${
        reports.filter(
        r =>
        r.severity.toLowerCase()=="high" ||
        r.severity.toLowerCase()=="critical"
        ).length
        }
        </h2>

        <p>High Risk</p>

    </div>



    <div class="stat-card">

        <i class="fa-solid fa-location-dot"></i>

        <h2>
        ${
        new Set(
        reports.map(r=>r.location)
        ).size
        }
        </h2>

        <p>Affected Cities</p>

    </div>



    <div class="stat-card">

        <i class="fa-solid fa-circle-check"></i>

        <h2>
        ${
        reports.filter(
        r=>r.status=="Active"
        ).length
        }
        </h2>

        <p>Active Cases</p>

    </div>


    `;

}



// ================= LOAD REPORTS =================


async function loadReports(){

    try{

        const response = await fetch(
    "https://aegis-ai-backend-6st7.onrender.com/emergency"
);
        const reports = await response.json();

        updateStats(reports);

        const box = document.getElementById("reportList");
        const search =
            document.getElementById("searchReport")?.value.toLowerCase() || "";

        const severity =
            document.getElementById("severityFilter")?.value || "All";

        const status =
            document.getElementById("statusFilter")?.value || "All";


        const filtered = reports.filter(r=>{

            const matchSearch =
                r.incident_type.toLowerCase().includes(search) ||
                r.location.toLowerCase().includes(search);

            const matchSeverity =
                severity==="All" ||
                r.severity===severity;

            const matchStatus =
                status==="All" ||
                r.status===status;

            return matchSearch && matchSeverity && matchStatus;

        });


        if(filtered.length===0){

            box.innerHTML="<p>No matching reports.</p>";
            return;

        }

        box.innerHTML="";


        filtered.forEach((r,index)=>{

            box.innerHTML += `

            <div class="report-card">

                <div class="report-header">

                    <h3>#${index+1} ${r.incident_type}</h3>

                    <div class="badges">

                        <span class="badge ${r.severity.toLowerCase()}">
                            ${r.severity}
                        </span>

                        <span class="badge ${r.status.toLowerCase()}">
                            ${r.status}
                        </span>

                    </div>

                </div>

                <p><b>📍 Location:</b> ${r.location}</p>

                <p>${r.description}</p>

                <div class="report-footer">

                    <span>Case ID : EMG-${1000+index}</span>

                    <span>${new Date().toLocaleDateString()}</span>

                </div>

            </div>

            `;

        });

    }

    catch(error){

        console.log(error);

    }

}
 loadReports();
// ================= MAP =================


let map = L.map("map")
.setView([20.5937,78.9629],5);



L.tileLayer(
"https://tile.openstreetmap.org/{z}/{x}/{y}.png",
{
    maxZoom:19
}
).addTo(map);



let markers=[];




// ================= LOAD MAP MARKERS =================


async function loadMapMarkers(){


    markers.forEach(
    marker=>map.removeLayer(marker)
    );


    markers=[];



  const response = await fetch(
    "https://aegis-ai-backend-6st7.onrender.com/emergency"
);


    const reports =
    await response.json();




    reports.forEach(report=>{


        if(report.latitude && report.longitude){



            const marker =
            L.marker([

                report.latitude,
                report.longitude

            ])

            .addTo(map)

            .bindPopup(`

                <b>${report.incident_type}</b>
                <br>

                ${report.location}

                <br>

                Severity:
                ${report.severity}

            `);



            markers.push(marker);


        }


    });




    if(reports.length>0){


        const last =
        reports[reports.length-1];



        if(last.latitude && last.longitude){


            map.setView(

            [
            last.latitude,
            last.longitude
            ],

            12

            );

        }


    }


}


loadMapMarkers();

document.getElementById("searchReport")
?.addEventListener("input",loadReports);

document.getElementById("severityFilter")
?.addEventListener("change",loadReports);

document.getElementById("statusFilter")
?.addEventListener("change",loadReports);


// ================= WEATHER =================


async function loadWeather(){


    try{


        const response = await fetch(
    "https://aegis-ai-backend-6st7.onrender.com/weather/Nellore"
);


        const weather = await response.json();



        document.getElementById("weatherCity").textContent =
        weather.city;


        document.getElementById("temperature").textContent =
        weather.temperature;


        document.getElementById("humidity").textContent =
        weather.humidity;


        document.getElementById("rain").textContent =
        weather.rain;


        document.getElementById("wind").textContent =
        weather.wind;


        document.getElementById("weatherAlert").textContent =
        weather.alert;



    }

    catch(error){

        console.log("Weather error",error);

    }

}


// IMPORTANT
loadWeather();
