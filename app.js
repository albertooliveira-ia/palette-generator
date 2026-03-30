document.addEventListener("DOMContentLoaded", () => {
    
    const btn = document.getElementById("btnAction");
    const colorText = document.getElementById("colorName");

    const hexValues = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

    btn.addEventListener("click", () => {
        let hexColor = "#";

        for (let i = 0; i < 6; i++) {
            const randomIndex = Math.floor(Math.random() * hexValues.length);
            hexColor += hexValues[randomIndex];
        }

        document.body.style.backgroundColor = hexColor;
        colorText.innerText = hexColor;
        colorText.style.color = hexColor;

        console.log("Nuevo color generado: " + hexColor);
    });
});