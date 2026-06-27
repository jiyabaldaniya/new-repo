const photos=[

"images/photo1.jpg",
"images/photo2.jpg",
"images/photo3.jpg",
"images/photo4.jpg"

];

const captions=[

"Every picture tells a beautiful story ❤️",

"Smiles that I'll always remember 😊",

"Our unforgettable memories ✨",

"The best moments of my life 💖"

];

let i=0;

const img=document.getElementById("galleryImage");
const cap=document.getElementById("caption");

cap.innerHTML=captions[0];

setInterval(()=>{

i++;

if(i>=photos.length){

i=0;

}

img.style.opacity=0;

setTimeout(()=>{

img.src=photos[i];

cap.innerHTML=captions[i];

img.style.opacity=1;

},500);

},3000);