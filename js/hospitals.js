const searchInput = document.getElementById("searchInput");
const container = document.getElementById("hospitalContainer");

const defaultHospitals = container.innerHTML;

// Search
searchInput.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    document.querySelectorAll(".hospital-card").forEach(card => {

        const text = card.innerText.toLowerCase();

        card.style.display = text.includes(value) ? "block" : "none";

    });

});

// Load nearby hospitals
function loadNearbyHospitals(lat, lon){

    fetch(`https://overpass-api.de/api/interpreter?data=
[out:json];
(
node["amenity"="hospital"](around:10000,${lat},${lon});
);
out;`)

    .then(res=>res.json())

    .then(data=>{

        if(data.elements.length===0) return;

        container.innerHTML="";

        data.elements.forEach(place=>{

            const name=place.tags.name || "Unknown Hospital";

            container.innerHTML += `

            <div class="hospital-card">

                <h2>${name}</h2>

                <p><strong>Type:</strong> Hospital</p>

                <p><strong>Latitude:</strong> ${place.lat.toFixed(4)}</p>

                <p><strong>Longitude:</strong> ${place.lon.toFixed(4)}</p>

                <div class="buttons">

                    <a target="_blank"
                    href="https://www.google.com/maps?q=${place.lat},${place.lon}">
                        <button>Directions</button>
                    </a>

                </div>

            </div>

            `;

        });

    })

    .catch(()=>{

        container.innerHTML=defaultHospitals;

    });

}

// Get location
if(navigator.geolocation){

    navigator.geolocation.getCurrentPosition(

        pos=>{

            loadNearbyHospitals(

                pos.coords.latitude,
                pos.coords.longitude

            );

        },

        ()=>{

            container.innerHTML=defaultHospitals;

        }

    );

}