function copiarIP(){

var ip = document.getElementById("ip");

navigator.clipboard.writeText(ip.value);

alert("📋 IP copiado!");

}

fetch("https://api.mcsrvstat.us/2/rawcraft.net")

.then(res => res.json())

.then(data => {

if(data.online){

document.getElementById("status").innerHTML =
"🟢 Online | Players: " + data.players.online;

}else{

document.getElementById("status").innerHTML =
"🔴 Offline";

}

});