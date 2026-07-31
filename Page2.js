const clickBtn = document.getElementById("clickBtn");
const messages = document.querySelectorAll(".message");
const finalBtn = document.getElementById("finalBtn");

let current = 0;

clickBtn.addEventListener("click", () => {

    if (current < messages.length) {

        messages[current].style.display = "block";

        // Move button below the new message
        messages[current].after(clickBtn);

        current++;

        if (current === messages.length) {
            clickBtn.style.display = "none";
            finalBtn.style.display = "inline-block";
        }

    }

});
function equalizeMessageHeight() {

    let tallest = 0;

    messages.forEach(message => {

        // Temporarily measure hidden messages
        message.style.display = "block";
        message.style.visibility = "hidden";

        tallest = Math.max(tallest, message.offsetHeight);

        message.style.display = "none";
        message.style.visibility = "visible";
    });

    messages.forEach(message => {
        message.style.height = tallest + "px";
    });

}

equalizeMessageHeight();
const heartsContainer = document.querySelector(".hearts");

function createHeart() {

    // Keep only 4 hearts on screen
    if (heartsContainer.children.length >= 4) return;

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 90 + "vw";
    heart.style.fontSize = (16 + Math.random() * 10) + "px";
    heart.style.animationDuration = (10 + Math.random() * 4) + "s";

    heartsContainer.appendChild(heart);

    heart.addEventListener("animationend", () => {
        heart.remove();
    });

}

setInterval(createHeart, 2500);