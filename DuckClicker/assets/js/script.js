const spanPoints = document.querySelector("span.points");
const spanPower = document.querySelector("span.power-value");
const spanLevel = document.querySelector("span.power-level");
const pPrice = document.querySelector("p.price");
const btn = document.querySelector(".bouton");
const duckImage = document.querySelector(".duck img");

let points = 0;
let puissanceClic = 1;
let nombreLevel = 0;
let prixAmelioration = 10;

duckImage.addEventListener("click", clickDuck);
btn.addEventListener("click", levelUp);

function clickDuck() {
    points += puissanceClic;
    spanPoints.textContent = Math.floor(points);
}

function levelUp() {
    if (points >= prixAmelioration) {
        nombreLevel +=1;
        points -= prixAmelioration;
        puissanceClic = 10 + (nombreLevel ** 1.5+1);
        prixAmelioration = 10 + (nombreLevel ** 1.8+1);
        spanLevel.textContent = nombreLevel
        spanPoints.textContent = Math.floor(points);
        spanPower.textContent = Math.floor(puissanceClic);
        pPrice.textContent = Math.floor(prixAmelioration);
    }
    toggleButton();
}

function toggleButton() {
    if (points < prixAmelioration) {
        btn.classList.remove("active");
        btn.classList.add("inactive");
        btn.style.pointerEvents = "none";
    } else (points >= prixAmelioration);
        btn.classList.remove("inactive");
        btn.classList.add("active");
        btn.style.pointerEvents = "all";
}

const spanAutoCount = document.querySelector(".auto-count");
const spanAutoPrice = document.querySelector(".auto-price-span");
const autoBtn = document.querySelector(".auto-btn");
let autoDucks = 0;
let prixAutoDuck = 50;
let puissanceAuto = 0;

autoBtn.addEventListener("click", acheterAutoDuck);

function acheterAutoDuck() {
    if (points >= prixAutoDuck) {
        points -= prixAutoDuck;
        autoDucks += 1;
        puissanceAuto = 5 + (autoDucks ** 1.6);
        prixAutoDuck = 50 + (autoDucks ** 2.1);
        spanPoints.textContent = Math.floor(points);
        spanAutoCount.textContent = autoDucks;
        spanAutoPrice.textContent = Math.floor(prixAutoDuck);
    }
}

setInterval(() => {
    if (autoDucks > 0) {
        points += puissanceAuto;
        spanPoints.textContent = Math.floor(points);
    }
}, 1000);

const darkModeBtn = document.querySelector(".dark-mode-btn");

darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // Change le texte du bouton selon le mode actif
    if (document.body.classList.contains("dark-mode")) {
        darkModeBtn.textContent = "Mode Clair";
    } else {
        darkModeBtn.textContent = "Mode Sombre";
    }
});