const search=document.getElementById("searchVolunteer");

search.addEventListener("keyup",function(){

const value=this.value.toLowerCase();

document.querySelectorAll(".volunteer-card").forEach(card=>{

const text=card.innerText.toLowerCase();

card.style.display=text.includes(value)?"block":"none";

});

});