const display = document.querySelector("#display");
const buttons = document.querySelector(".buttons");

let currentInput = "0";
let storedValue = null;
let selectedOperator = null;
let startNewInput = false;
let expression = null;

function updateDisplay() {
  display.textContent = expression || currentInput;
}

function enterNumber(number) {
  // After an operation or an error, the next digit starts a fresh number.
  if (startNewInput || currentInput === "Error") {
    currentInput = number === "." ? "0." : number;
    startNewInput = false;
  } else if (number === ".") {
    // Keep each number to a single decimal point.
    if (!currentInput.includes(".")) currentInput += ".";
  } else {
    currentInput = currentInput === "0" ? number : currentInput + number;
  }

  if (selectedOperator && expression) {
    expression = `${formatNumber(storedValue)} ${selectedOperator} ${currentInput}`;
  } else {
    expression = null;
  }
  updateDisplay();
}

function formatNumber(value) {
  return String(value);
}

function calculate(left, right, operator) {
  // Convert the text on the display to numbers before doing arithmetic.
  if (operator === "+") return left + right;
  if (operator === "-") return left - right;
  if (operator === "*") return left * right;
  if (operator === "/") return right === 0 ? null : left / right;
  return right;
}

function chooseOperator(operator) {
  if (currentInput === "Error") return;

  // If an operator is already waiting, calculate that pair first.
  if (selectedOperator && !startNewInput) {
    const result = calculate(storedValue, Number(currentInput), selectedOperator);
    if (result === null || !Number.isFinite(result)) {
      showError();
      return;
    }
    currentInput = String(Number(result.toPrecision(12)));
    updateDisplay();
  }

  storedValue = Number(currentInput);
  selectedOperator = operator;
  startNewInput = true;
  expression = `${currentInput} ${operator}`;
  updateDisplay();
}

function showError() {
  currentInput = "Error";
  storedValue = null;
  selectedOperator = null;
  startNewInput = true;
  expression = null;
  updateDisplay();
}

function pressEquals() {
  if (!selectedOperator || startNewInput || currentInput === "Error") return;

  const result = calculate(storedValue, Number(currentInput), selectedOperator);
  if (result === null || !Number.isFinite(result)) {
    showError();
    return;
  }

  // toPrecision trims floating point noise such as 0.1 + 0.2.
  currentInput = String(Number(result.toPrecision(12)));
  storedValue = null;
  selectedOperator = null;
  startNewInput = true;
  expression = null;
  updateDisplay();
}

function clearCalculator() {
  currentInput = "0";
  storedValue = null;
  selectedOperator = null;
  startNewInput = false;
  expression = null;
  updateDisplay();
}

function deleteLastDigit() {
  if (currentInput === "Error" || startNewInput) {
    currentInput = "0";
    startNewInput = false;
  } else {
    currentInput = currentInput.slice(0, -1) || "0";
  }
  if (selectedOperator) {
    expression = `${formatNumber(storedValue)} ${selectedOperator}${startNewInput ? "" : ` ${currentInput}`}`;
  } else {
    expression = null;
  }
  updateDisplay();
}

// One click listener handles every calculator button using its data attribute.
buttons.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.number !== undefined) enterNumber(button.dataset.number);
  if (button.dataset.operator) chooseOperator(button.dataset.operator);

  if (button.dataset.action === "clear") clearCalculator();
  if (button.dataset.action === "delete") deleteLastDigit();
  if (button.dataset.action === "equals") pressEquals();
});
