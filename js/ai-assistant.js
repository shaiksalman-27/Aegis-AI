// ================= ELEMENTS =================

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// ================= BOT RESPONSES =================

const responses = {

    "hello":"Hello! 👋 How can I assist you today?",

    "hi":"Hi! How can I help you?",

    "flood":"🌊 During a flood:\n\n• Move to higher ground.\n• Avoid walking through flood water.\n• Turn off electricity.\n• Follow official alerts.",

    "fire":"🔥 During a fire:\n\n• Evacuate immediately.\n• Stay low to avoid smoke.\n• Call emergency services.\n• Never use elevators.",

    "earthquake":"🌍 During an earthquake:\n\n• Drop, Cover and Hold.\n• Stay away from windows.\n• Do not use lifts.\n• Move to open space after shaking stops.",

    "ambulance":"🚑 Ambulance Emergency Number: 108",

    "police":"👮 Police Emergency Number: 100",

    "fire brigade":"🚒 Fire Emergency Number: 101",

    "help":"You can ask me about:\n\n• Flood\n• Fire\n• Earthquake\n• Ambulance\n• Police\n• First Aid",

    "first aid":"🩹 Call emergency services immediately. Apply first aid only if you're trained and it's safe to do so."

};

// ================= SEND MESSAGE =================

function sendMessage(){

    const text = userInput.value.trim();

    if(text==="") return;

    // User Message

    const userMsg=document.createElement("div");

    userMsg.className="user-message";

    userMsg.textContent=text;

    chatBox.appendChild(userMsg);

    // Bot Message

    const botMsg=document.createElement("div");

    botMsg.className="bot-message";

    const key=text.toLowerCase();

    botMsg.textContent=
        responses[key] ||
        "I don't have an answer for that yet. AI integration will be connected in the backend phase.";

    setTimeout(()=>{

        chatBox.appendChild(botMsg);

        chatBox.scrollTop=chatBox.scrollHeight;

    },500);

    userInput.value="";

}

// ================= EVENTS =================

sendBtn.addEventListener("click",sendMessage);

userInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        sendMessage();

    }

});