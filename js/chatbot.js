const chatBox =
document.getElementById("chatBox");



// ================= ADD MESSAGE =================

function addMessage(message,type){


chatBox.innerHTML += `


<div class="message ${type}">


<i class="fa-solid ${
type==="bot"
?
"fa-robot"
:
"fa-user"

}"></i>


<div>

<p>${message}</p>

</div>


</div>


`;



chatBox.scrollTop =
chatBox.scrollHeight;


}





// ================= SEND MESSAGE =================


async function sendMessage(){


const input =
document.getElementById("userInput");



const message =
input.value.trim();



if(message==="")
return;



// User message

addMessage(
message,
"user"
);



input.value="";



// Loading message

const loadingId =
"loading";



chatBox.innerHTML += `


<div class="message bot" id="${loadingId}">


<i class="fa-solid fa-robot"></i>


<div>

<p>
Aegis AI is analyzing...
</p>


</div>


</div>


`;



chatBox.scrollTop =
chatBox.scrollHeight;




try{


const response =
await fetch(

`http://127.0.0.1:8000/chat?message=${encodeURIComponent(message)}`,

{

method:"POST"

}

);




const data =
await response.json();




// remove loading

document.getElementById(loadingId).remove();




// AI response

addMessage(

data.reply.replace(/\n/g,"<br>"),

"bot"

);



}



catch(error){



document.getElementById(loadingId)?.remove();



addMessage(

"⚠️ Unable to connect with Aegis AI server",

"bot"

);



console.log(error);


}



}






// ================= QUICK BUTTONS =================


function sendQuick(text){


document.getElementById("userInput").value=text;


sendMessage();


}