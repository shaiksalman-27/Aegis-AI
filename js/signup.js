document.querySelector("form").addEventListener("submit", async function(e){

    e.preventDefault();


    const name = document.querySelector(
        'input[placeholder="Full Name"]'
    ).value;


    const email = document.querySelector(
        'input[type="email"]'
    ).value;


    const password = document.querySelector(
        'input[type="password"]'
    ).value;


    const phone = document.querySelector(
        'input[type="tel"]'
    ).value;



    try {


        const response = await fetch(
            `http://127.0.0.1:8000/signup?name=${name}&email=${email}&password=${password}&phone=${phone}`,
            {
                method:"POST",
                headers:{
                    "accept":"application/json"
                }
            }
        );


        const data = await response.json();



        if(response.ok){


            alert("Account created successfully");


            window.location.href="login.html";


        }

        else{


            alert(data.detail);


        }


    }


    catch(error){


        alert("Backend not connected");

        console.log(error);


    }


});