// ================= LOAD ADMIN DATA =================

async function loadAdminData(){

    try{


        // ================= STATS =================


        const statsResponse = await fetch(
            "http://127.0.0.1:8000/admin/stats"
        );


        const stats = await statsResponse.json();


        document.getElementById("totalReports").textContent =
        stats.total_emergencies;



        // ================= EMERGENCY REPORTS =================


        const reportResponse = await fetch(
            "http://127.0.0.1:8000/emergency"
        );


        const reports = await reportResponse.json();



        const container =
        document.getElementById("adminReports");



        container.innerHTML="";



        if(reports.length===0){

            container.innerHTML =
            "<h3>No Emergency Reports</h3>";

            return;

        }




        reports.slice().reverse().forEach(report=>{


            container.innerHTML += `


            <div class="report-card">


                <h3>
                ${report.incident_type}
                </h3>


                <p>
                📍 Location:
                ${report.location}
                </p>


                <p>
                Severity:
                ${report.severity}
                </p>


                <p>
                Status:
                <b>${report.status}</b>
                </p>


                <p>
                ${report.description}
                </p>



                ${
                report.status==="Active"

                ?

                `<button onclick="resolveEmergency(${report.id})">
                Resolve Case
                </button>`

                :

                `<button disabled>
                Resolved
                </button>`

                }


            </div>


            `;


        });



    }

    catch(error){

        console.log(error);

    }


}




// ================= RESOLVE EMERGENCY =================


async function resolveEmergency(id){


    try{


        await fetch(

        `http://127.0.0.1:8000/emergency/${id}?status=Resolved`,

        {
            method:"PUT"
        }

        );


        alert(
            "Emergency Resolved Successfully"
        );


        loadAdminData();



    }

    catch(error){

        console.log(error);

    }

}





// ================= LOAD USERS =================


async function loadUsers(){


    try{


        const response =
        await fetch(
        "http://127.0.0.1:8000/users"
        );


        const users =
        await response.json();



        const container =
        document.getElementById("adminUsers");



        if(!container)
            return;



        container.innerHTML="";



        users.forEach(user=>{


            container.innerHTML += `


            <div class="user-card">


                <h3>
                ${user.name}
                </h3>


                <p>
                📧 ${user.email}
                </p>


                <p>
                📱 ${user.phone || "Not Available"}
                </p>


                <p>
                Role:
                ${user.role}
                </p>


            </div>


            `;


        });



    }

    catch(error){

        console.log(error);

    }


}





// ================= MAP =================



let adminMap;



let adminMarkers=[];



function initAdminMap(){



    adminMap =
    L.map("adminMap",{

        center:[20.5937,78.9629],

        zoom:5

    });



    L.tileLayer(

    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",

    {

        maxZoom:19

    }

    ).addTo(adminMap);



}





// ================= LOAD MAP MARKERS =================



async function loadAdminMap(){


    try{


        if(!adminMap)
            return;



        // Remove old markers

        adminMarkers.forEach(marker=>{

            adminMap.removeLayer(marker);

        });



        adminMarkers=[];



        const response =
        await fetch(
        "http://127.0.0.1:8000/emergency"
        );



        const reports =
        await response.json();




        reports.forEach(report=>{



            if(
                report.latitude &&
                report.longitude
            ){


let markerColor = "green";


const severity =
report.severity.toLowerCase();


if(
    severity === "high" ||
    severity === "critical"
){

    markerColor = "red";

}

else if(severity === "medium"){

    markerColor = "orange";

}



// Custom marker

let marker =
L.circleMarker(

[
report.latitude,
report.longitude
],

{

radius:10,

color:markerColor,

fillColor:markerColor,

fillOpacity:0.8

}

)

.addTo(adminMap); 
                 



            marker.bindPopup(`
                <h3>
                ${report.incident_type}
                </h3>


                <p>
                📍 ${report.location}
                </p>


                <p>
                Severity:
                ${report.severity}
                </p>


                <p>
                Status:
                ${report.status}
                </p>


                `);



                adminMarkers.push(marker);



            }



        });




        if(reports.length>0){


            let last =
            reports[reports.length-1];



            if(
            last.latitude &&
            last.longitude
            ){


                adminMap.setView(

                [

                last.latitude,

                last.longitude

                ],

                12

                );

            }


        }




        // Fix map size

        setTimeout(()=>{

            adminMap.invalidateSize();

        },300);



    }


    catch(error){

        console.log(
            "Map Error",
            error
        );

    }


}







// ================= START =================



window.addEventListener(
"load",
()=>{


    loadAdminData();


    loadUsers();


    initAdminMap();



    setTimeout(()=>{

        loadAdminMap();

    },500);



});






// Auto refresh

setInterval(()=>{


    loadAdminData();

    loadUsers();

    loadAdminMap();


},10000);