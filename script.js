// script.js

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".game-card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";

        setTimeout(() => {
            card.style.transition = "0.6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 150);

    });

    const title = document.querySelector("header h1");

    let glow = 0;

    setInterval(() => {

        glow += 0.08;

        const size = 15 + Math.sin(glow) * 8;

        title.style.textShadow =
            `0 0 ${size}px #38bdf8,
             0 0 ${size * 2}px #0ea5e9`;

    }, 30);

    document.querySelectorAll(".coming button").forEach(btn => {

        btn.addEventListener("click", e => {
            e.preventDefault();
            alert("🚧 This game is coming soon!");
        });

    });

});