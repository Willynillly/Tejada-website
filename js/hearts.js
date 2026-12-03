const eventsCard = document.getElementById("heart");

function spawnHeart() {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "♥";
    heart.setAttribute("aria-hidden", "true");

    heart.style.left = Math.random() * 90 + 5 + "%";
    heart.style.fontSize = Math.random() * 10 + 12 + "px";

    eventsCard.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 3500);
}

setInterval(spawnHeart, 800);