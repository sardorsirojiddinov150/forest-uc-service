let packageName = "";

document.querySelectorAll(".buy-btn").forEach(btn=>{

btn.onclick=function(){

packageName=this.parentElement.querySelector("h3").innerText;

document.getElementById("selectedPackage").value=packageName;

document.getElementById("orderModal").style.display="flex";

}

});

function closeModal(){

document.getElementById("orderModal").style.display="none";

}

function sendOrder(){

const id=document.getElementById("pubgId").value;

const nick=document.getElementById("nickname").value;

const paket=document.getElementById("selectedPackage").value;

const TOKEN="BOT_TOKEN";
const CHAT_ID="CHAT_ID";

const text=
🌲 FOREST UC SERVISE

🆔 PUBG ID: ${id}

👤 Nickname: ${nick}

📦 Paket: ${paket};

fetch(https://api.telegram.org/bot${TOKEN}/sendMessage,{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

chat_id:CHAT_ID,

text:text

})

})

.then(()=>{

alert("Buyurtma yuborildi.");

closeModal();

})

.catch(()=>{

alert("Xatolik yuz berdi.");

});

}
function updateStatus(){

    document.getElementById("status").innerHTML="🟡 Kutilmoqda";

    setTimeout(()=>{
        document.getElementById("status").innerHTML="🟢 To'landi";
    },5000);

    setTimeout(()=>{
        document.getElementById("status").innerHTML="✅ UC yuborildi";
    },10000);
function orderNow() {
    window.open("https://t.me/FOREST_UC_SERVISE", "_blank");
}

Telegram (https://t.me/FOREST_UC_SERVISE)
S.S.K
﷼؋
}