const letter = `

Sometimes...

People come into our lives for a reason.

You came into mine...

And unknowingly made it brighter.

Thank you for every smile.

Thank you for every laugh.

Thank you for always being there.

No matter what happens...

You'll always have a special place in my heart.

❤️

Happy Birthday...

My Favourite Person.

`;

let i = 0;

function typing(){

if(i < letter.length){

document.getElementById("letterText").innerHTML += letter.charAt(i);

i++;

setTimeout(typing,35);

}

}

typing();