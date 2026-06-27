const text = "Happy Birthday ❤️";

let i = 0;

function typing() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 100);
    }
}

typing();

// Start button
document.getElementById("startBtn").onclick = function () {
    window.location.href = "story1.html";
};