const story = `

Every memory with you...

became a beautiful chapter of my life.

Every laugh...

Every silly moment...

Every late-night conversation...

Every smile...

became priceless.

And today...

I just want to say...

Thank you for being a part of my life. ❤️

`;

let i = 0;

function typing(){

if(i < story.length){

document.getElementById("storyText").innerHTML += story.charAt(i);

i++;

setTimeout(typing,35);

}

}

typing();

const hearts = document.querySelector(".hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    const emojis = ["❤️","💖","💕","💗","💘"];

    heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (20 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 4) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 300);