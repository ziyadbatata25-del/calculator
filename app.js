const display = document.queryElementById("display");
let storedValue = null;
let operation = null;
let startNewNumber = true;

function clearCalculator() {
  display.value = "0";
  storedValue = null;
  operation = null;
  startNewNumber = true;
}

function enterNumber(value) {
  if (value === "." && display.value.includes(".")) return;

  if (startNewNumber) {
    display.value = value === "." ? "0." : value;
    startNewNumber = false;
  } else if (display.value === "0" && value !== ".") {
    display.value = value;
  } else {
    display.value += value;
  }
}

function setOperation(nextOperation) {
  const current = Number(display.value);
  if (!Number.isFinite(current)) return;

  if (storedValue !== null && operation !== null && !startNewNumber) {
    calculate();
  }

  storedValue = Number(display.value);
  operation = nextOperation;
  startNewNumber = true;
}

function calculate() {
  if (storedValue === null || operation === null) return;

  const right = Number(display.value);
  let result;

  switch (operation) {
    case "+": result = storedValue + right; break;
    case "-": result = storedValue - right; break;
    case "*": result = storedValue * right; break;
    case "/":
      if (right === 0) {
        display.value = "Cannot divide by zero";
        storedValue = null;
        operation = null;
        startNewNumber = true;
        return;
      }
      result = storedValue / right;
      break;
  }

  if (!Number.isFinite(result)) {
    display.value = "Overflow";
  } else {
    display.value = String(Number(result.toPrecision(12)));
  }
  storedValue = null;
  operation = null;
  startNewNumber = true;
}

document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.number !== undefined) {
      enterNumber(button.dataset.number);
    } else if (button.dataset.operation) {
      setOperation(button.dataset.operation);
    } else if (button.dataset.action === "equals") {
      calculate();
    } else if (button.dataset.action === "clear") {
      clearCalculator();
    } else if (button.dataset.action === "backspace") {
      display.value = display.value.length > 1
        ? display.value.slice(0, -1)
        : "0";
    } else if (button.dataset.action === "sign") {
      if (display.value !== "0") {
        display.value = String(-Number(display.value));
      }
    } else if (button.dataset.action === "percent") {
      display.value = String(Number(display.value) / 100);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9.]$/.test(event.key)) enterNumber(event.key);
  else if (["+", "-", "*", "/"].includes(event.key)) setOperation(event.key);
  else if (event.key === "Enter" || event.key === "=") calculate();
  else if (event.key === "Backspace") {
    display.value = display.value.length > 1
      ? display.value.slice(0, -1)
      : "0";
  } else if (event.key === "Escape") clearCalculator();
});
