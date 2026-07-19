const darkMode=document.getElementById("darkMode");
const notifications=document.getElementById("notifications");
const location=document.getElementById("location");
const voice=document.getElementById("voice");
const emailAlerts=document.getElementById("emailAlerts");

window.onload=()=>{

    darkMode.checked=localStorage.getItem("darkMode")==="true";
    notifications.checked=localStorage.getItem("notifications")!=="false";
    location.checked=localStorage.getItem("location")!=="false";
    voice.checked=localStorage.getItem("voice")==="true";
    emailAlerts.checked=localStorage.getItem("emailAlerts")==="true";

    applyTheme();

};

function applyTheme(){

    if(darkMode.checked){

        document.body.style.background="#1b1b1b";
        document.body.style.color="white";

    }else{

        document.body.style.background="#eef4ff";
        document.body.style.color="black";

    }

}

darkMode.onchange=applyTheme;

document.getElementById("saveSettings").onclick=()=>{

    localStorage.setItem("darkMode",darkMode.checked);
    localStorage.setItem("notifications",notifications.checked);
    localStorage.setItem("location",location.checked);
    localStorage.setItem("voice",voice.checked);
    localStorage.setItem("emailAlerts",emailAlerts.checked);

    alert("✅ Settings Saved");

};