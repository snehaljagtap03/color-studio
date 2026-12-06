const themes = [

    {
        name: "Ocean Breeze",
        color: "#00e5ff",
        image: "images/ocean.jpg"
    },

    {
        name: "Sunset Glow",
        color: "#ff4b6e",
        image: "images/sunset.jpg"
    },

    {
        name: "Purple Dream",
        color: "#d9a7ff",
        image: "images/purple.jpg"
    },

    {
        name: "Fresh Nature",
        color: "#7cffb2",
        image: "images/nature.jpg"
    },

    {
        name: "Golden Hour",
        color: "#ffb700",
        image: "images/golden.jpg"
    },

    {
        name: "Midnight Sky",
        color: "#8ca9d8",
        image: "images/midnight.jpg"
    }

];

let currentTheme = 0;
let count = 0;

const changeBtn = document.getElementById("changeBtn");
const resetBtn = document.getElementById("resetBtn");

const themeName = document.getElementById("themeName");
const colorDot = document.getElementById("colorDot");
const paletteImage = document.getElementById("paletteImage");
const counter = document.getElementById("count");
function applyTheme(index) {

    const selectedTheme = themes[index];
    document.body.style.backgroundImage = `
        linear-gradient(
            rgba(0,0,0,0.25),
            rgba(0,0,0,0.25)
        ),
        url("${selectedTheme.image}")
    `;

    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    themeName.textContent = selectedTheme.name;

    colorDot.style.backgroundColor = selectedTheme.color;
    paletteImage.src = selectedTheme.image;
}
function changeColor() {

    let newTheme;
    do {
        newTheme = Math.floor(Math.random() * themes.length);
    }
    while (newTheme === currentTheme);

    currentTheme = newTheme;

    applyTheme(currentTheme);

    count++;

    counter.textContent = count;
}
function resetColor() {

    currentTheme = 0;
    count = 0;

    applyTheme(currentTheme);
   counter.textContent = count;
}
changeBtn.addEventListener("click", changeColor);
resetBtn.addEventListener("click", resetColor);
applyTheme(0);