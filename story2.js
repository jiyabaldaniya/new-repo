const story = `

Then something beautiful happened...

Our conversations became longer.

Every "Hi"

turned into hours of chatting.

Every smile

became a reason to smile even more.

You became the first person

I wanted to tell everything to.

Slowly...

You weren't just my friend anymore...

You became my safe place. ❤️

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