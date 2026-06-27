const story = `

Life was going on normally...

One random day...

A new person came into my life.

At first...

We were just strangers.

Slowly...

We started talking.

Then laughing.

Then sharing everything.

Without even realizing...

You became one of the most important people in my life. ❤️

`;

let i = 0;

function typeStory(){

if(i < story.length){

document.getElementById("storyText").innerHTML += story.charAt(i);

i++;

setTimeout(typeStory,35);

}

}

typeStory();