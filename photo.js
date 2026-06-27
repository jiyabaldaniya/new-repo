const photos=[

"image/img1.jpg",
"image/img2.jpg",
"image/img3.jpg",
"image/img10.jpg",

];

const gallery=document.getElementById("gallery");

let index=0;

function addPhoto(){

    if(index>=photos.length){

        setTimeout(()=>{

            window.location.href="final.html";

        },3000);

        return;
    }

    const img=document.createElement("img");

    img.src=photos[index];

    img.classList.add("photo");

    gallery.appendChild(img);

    setTimeout(()=>{

        img.classList.add("show");

    },100);

    index++;

}

addPhoto();

setInterval(addPhoto,2000);