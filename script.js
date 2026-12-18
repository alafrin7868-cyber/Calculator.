const display = document.getElementById("display");

// Add values to display
function appendValue(value) {
if (display.value === "Error") {
display.value = "";
}

display.value += value;

}

// Clear display
function clearDisplay() {
display.value = "";
}

// Delete last character
function deleteLast() {
display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
try {
if (display.value.trim() === "") return;

    let expression = display.value;

    // Allow only valid calculator characters
    if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
        throw new Error("Invalid input");
    }

    let result = Function('"use strict"; return (' + expression + ')')();

    if (!Number.isFinite(result)) {
        throw new Error("Invalid calculation");
    }

    display.value = Number(result.toPrecision(12));

} catch {
    display.value = "Error";
}

}

// Keyboard support
document.addEventListener("keydown", function(event) {

if (/^[0-9+\-*/%.]$/.test(event.key)) {
    appendValue(event.key);
}

else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    calculate();
}

else if (event.key === "Backspace") {
    deleteLast();
}

else if (event.key === "Escape") {
    clearDisplay();
}

});