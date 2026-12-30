/* ---------- JavaScript: how it works ---------- */

// 1. The calculator's "memory" (called state)
let currentValue = "0";   // what the user is typing now
let previousValue = "";   // the first number, saved when an operator is pressed
let operator = null;      // +, −, ×, ÷ or nothing yet
let justCalculated = false;

// 2. Grab the two display areas
const currentEl = document.getElementById("current");
const previousEl = document.getElementById("previous");

// 3. Show the state on screen
function updateDisplay() {
  currentEl.textContent = currentValue;
  previousEl.textContent = operator ? previousValue + " " + operator : "";
}

// 4. Typing a number or a dot
function appendNumber(char) {
  // Start fresh after a result, so "5 = 3" doesn't become "53"
  if (justCalculated) {
    currentValue = "0";
    justCalculated = false;
  }
  // Only one decimal point per number
  if (char === "." && currentValue.includes(".")) return;

  currentValue = currentValue === "0" && char !== "." ? char : currentValue + char;
}

// 5. Pressing an operator
function chooseOperator(op) {
  // If a calculation is already waiting (e.g. 5 + 3 then +), finish it first
  if (operator && !justCalculated) calculate();

  operator = op;
  previousValue = currentValue;
  currentValue = "0";
  justCalculated = false;
}

// 6. The actual maths
function calculate() {
  if (!operator) return;

  const a = parseFloat(previousValue);
  const b = parseFloat(currentValue);
  let result;

  if (operator === "+") result = a + b;
  if (operator === "−") result = a - b;
  if (operator === "×") result = a * b;
  if (operator === "÷") {
    if (b === 0) {
      currentValue = "Can't divide by 0";
      operator = null;
      previousValue = "";
      justCalculated = true;
      return;
    }
    result = a / b;
  }

  // Round to avoid 0.1 + 0.2 = 0.30000000000000004
  currentValue = String(Math.round(result * 1e10) / 1e10);
  operator = null;
  previousValue = "";
  justCalculated = true;
}

function clearAll() {
  currentValue = "0";
  previousValue = "";
  operator = null;
  justCalculated = false;
}

function deleteLast() {
  if (justCalculated) return;
  currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : "0";
}

// 7. Listen for clicks on every button
document.querySelectorAll("button").forEach(function (button) {
  button.addEventListener("click", function () {
    const number = button.dataset.number;
    const op = button.dataset.operator;
    const action = button.dataset.action;

    if (number !== undefined) appendNumber(number);
    if (op !== undefined) chooseOperator(op);
    if (action === "equals") calculate();
    if (action === "clear") clearAll();
    if (action === "delete") deleteLast();

    updateDisplay();
  });
});

updateDisplay();
