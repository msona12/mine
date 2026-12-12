const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const proposal = document.getElementById("proposal");
const success = document.getElementById("success");

// Yes button
yesBtn.addEventListener("click", function() {

    proposal.style.display = "none";
    success.style.display = "block";

    // Celebration hearts
    for (let i = 0; i < 40; i++) {
        createHeart();
    }
});

// No button runs away
noBtn.addEventListener("mouseover", function() {

    const x = Math.random() * 200 - 100;
    const y = Math.random() * 150 - 75;

    noBtn.style.transform =
        `translate(${x}px, ${y}px)`;
});

// Mobile support
noBtn.addEventListener("touchstart", function(e) {
    e.preventDefault();

    const x = Math.random() * 150 - 75;
    const y = Math.random() * 100 - 50;

    noBtn.style.transform =
        `translate(${x}px, ${y}px)`;
});

// Floating hearts
function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration =
        (Math.random() * 3 + 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Background animation
setInterval(createHeart, 500);