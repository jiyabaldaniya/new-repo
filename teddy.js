const teddy = document.getElementById("teddy");
const message = document.getElementById("message");
const nextBtn = document.getElementById("nextBtn");

message.style.display = "none";
nextBtn.style.display = "none";

setTimeout(() => {

    teddy.classList.add("walk");

},500);

setTimeout(() => {

    message.style.display = "block";

},5000);

setTimeout(() => {

    nextBtn.style.display = "inline-block";

},6500);

nextBtn.onclick = ()=>{

window.location.href="cake.html";

}