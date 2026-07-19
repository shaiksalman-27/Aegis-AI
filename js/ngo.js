async function loadNGOReports(){

    try{

        const response = await fetch("http://127.0.0.1:8000/emergency");

        const reports = await response.json();

        const container = document.getElementById("ngoReports");

        if(reports.length===0){

            container.innerHTML="<p>No emergency requests available.</p>";
            return;

        }

        container.innerHTML="";

        reports.forEach(report=>{

            const div=document.createElement("div");

            div.className="report-card";

            div.innerHTML=`
                <h3>${report.incident_type}</h3>
                <p><strong>Location:</strong> ${report.location}</p>
                <p><strong>Severity:</strong> ${report.severity}</p>
                <p><strong>Status:</strong> ${report.status}</p>
                <p>${report.description}</p>
            `;

            container.appendChild(div);

        });

    }catch(error){

        console.log(error);

    }

}

loadNGOReports();