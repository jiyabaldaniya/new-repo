const cake = document.getElementById("cake");
const knife = document.getElementById("knife");
const wish = document.getElementById("wish");
const btn = document.getElementById("nextBtn");

wish.style.display="none";
btn.style.display="none";
knife.style.display="none";

cake.onclick=function(){

knife.style.display="block";

knife.classList.add("cut");

cake.style.transform="scale(.9)";

setTimeout(()=>{

cake.innerHTML="🍰🍰";

wish.style.display="block";

btn.style.display="inline-block";

confetti();

},1800);

}

btn.onclick = () => {

    window.location.href = "photo.html";

}

function confetti(){

for(let i=0;i<150;i++){

let c=document.createElement("div");

c.className="confetti";

c.style.left=Math.random()*100+"vw";

c.style.animationDuration=(Math.random()*3+2)+"s";

c.style.background=`hsl(${Math.random()*360},100%,50%)`;

document.body.appendChild(c);

}

}