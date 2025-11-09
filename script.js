function greetUser() {
    const nameInput = document.getElementById("name");
    const output = document.getElementById("output");
    const name = nameInput.value.trim();

    if (name === "") {
        output.textContent = " Please enter a valid name.";
        return;
    }



    output.textContent = "Hello, " + name + " Welcome to my page";

}

document.addEventListener("DOMContentLoaded", () => {
    const greetBtn = document.getElementById("greetbutton");
    greetBtn.addEventListener("click", greetUser);
});
let clickCount = 0; // counter starts at 0

function greetUser() {
    const nameInput = document.getElementById("name");
    const output = document.getElementById("output");
    const clicksInfo = document.getElementById("clicksInfo");
    const name = nameInput.value.trim();

    if (name === "") {
        output.textContent = "⚠️ Please enter a valid name.";
        output.style.color = "red";
        return;
    }


    output.textContent = "Hello, " + name + "! Welcome to my page.";
    output.style.color = "darkblue";


    clickCount++;
    clicksInfo.textContent = `You have clicked the button ${clickCount} time${clickCount === 1 ? "" : "s"}.`;
}

document.addEventListener("DOMContentLoaded", () => {
    const greetBtn = document.getElementById("greetbutton");
    greetBtn.addEventListener("click", greetUser);
});
