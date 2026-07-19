const user = JSON.parse(localStorage.getItem("user"));

if(!user){
    window.location.href="login.html";
}


async function loadProfile(){

    try{

        const response = await fetch(
            `http://127.0.0.1:8000/profile/${user.email}`
        );


        const data = await response.json();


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
    catch(error){

        console.log(error);

        alert("Backend not running");

    }

}


loadProfile();