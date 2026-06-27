function releaseBalloons(){

const container=document.getElementById("balloons");

for(let i=0;i<40;i++){

let balloon=document.createElement("div");

balloon.className="balloon";

balloon.innerHTML=["🎈","🎉","❤️","✨"][Math.floor(Math.random()*4)];

balloon.style.left=Math.random()*100+"vw";

balloon.style.animationDuration=(Math.random()*4+5)+"s";

balloon.style.fontSize=(30+Math.random()*30)+"px";

container.appendChild(balloon);

}

}