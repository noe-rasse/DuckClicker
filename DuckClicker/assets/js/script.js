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

