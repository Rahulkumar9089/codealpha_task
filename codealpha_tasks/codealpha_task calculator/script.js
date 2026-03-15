const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

function updateDisplay() {
    display.value = expression;
}

function calculate() {
    try {
        expression = eval(expression).toString();
    } catch {
        expression = "Error";
    }
    updateDisplay();
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;

        if (value === "C") {
            expression = "";
        } 
        else if (value === "←") {
            expression = expression.slice(0, -1);
        } 
        else if (value === "=") {
            calculate();
            return;
        } 
        else {
            expression += value;
        }

        updateDisplay();
    });
});

document.addEventListener("keydown", (e) => {
    const key = e.key;

    if (!isNaN(key) || "+-*/.".includes(key)) {
        expression += key;
    } 
    else if (key === "Enter") {
        calculate();
        return;
    } 
    else if (key === "Backspace") {
        expression = expression.slice(0, -1);
    } 
    else if (key === "Escape") {
        expression = "";
    }

    updateDisplay();
});