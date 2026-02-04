const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".btn");
const backspaceButton = document.getElementById("backspace");
console.log(buttons);
let currentInput = "";
let previousInput = "";
let operator = null;
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;
    if (!isNaN(value) || value === ".") {
      handleNumber(value);
    } else if (value === "C") {
      clear();
    } else if (value === "=") {
      calculate();
    } else if (value === "⌫") {
      backspace();
    } else {
      handleOperator(value);
    }
    updateDisplay();
  });
});
function handleNumber(num) {
  if (num === "." && currentInput.includes(".")) return;
  currentInput += num;
}
function handleOperator(op) {
  if (currentInput === "") return;
  if (operator !== null) {
    calculate();
  }
  previousInput = currentInput;
  operator = op;
  currentInput = "";
}
function calculate() {
  let result;
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);
  if (isNaN(prev) || isNaN(current)) return;
  switch (operator) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "*":
      result = prev * current;
      break;
    case "/":
      if (current === 0) {
        display.value = "Error";
        clear();
        return;
      }
      result = prev / current;
      break;
    default:
      return;
  }
  currentInput = result.toString();
  operator = null;
  previousInput = "";
}
function clear() {
  currentInput = "";
  previousInput = "";
  operator = null;
}
function updateDisplay() {
  display.value =
    `${currentInput}${operator ? ` ${operator}` : ""}${previousInput ? ` ${previousInput}` : ""}` ||
    "0";
}
function backspace() {
  currentInput = currentInput.slice(0, -1);
}
// handle keyboard input
document.addEventListener("keydown", (event) => {
  const key = event.key;
  if (!isNaN(key) || key === ".") {
    handleNumber(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Escape") {
    clear();
  } else if (["+", "-", "*", "/"].includes(key)) {
    handleOperator(key);
  }
  updateDisplay();
});
