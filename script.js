const text = "Hey, You Know What !\nYou're the most charming human I ever met ❤️";

const typing = document.getElementById("typing");

let i = 0;

function typeWriter() {
    if (i < text.length) {
        if (text.charAt(i) === "\n") {
            typing.innerHTML += "   ";
        } else {
            typing.innerHTML += text.charAt(i);
        }

        i++;
        setTimeout(typeWriter, 60);
    }
}

typeWriter();
const floatingBg = document.querySelector(".floating-bg");
const emojis = ["❤"];

function createFloatingEmoji() {
    // Never allow more than 4 emojis
if (floatingBg.children.length >= 7) return;

    const emoji = document.createElement("span");
    emoji.className = "float-item";
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    emoji.style.left = Math.random() * 90 + "%";
    emoji.style.fontSize = (18 + Math.random() * 10) + "px";
    emoji.style.animationDuration = (12 + Math.random() * 5) + "s";

    floatingBg.appendChild(emoji);

    emoji.addEventListener("animationend", () => {
        emoji.remove();
    });
}

setInterval(createFloatingEmoji, 1500);