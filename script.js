const display = document.getElementById("display");

function appendNumber(num) {
  const current = display.innerText;
  if (current === "Error") {
    display.innerText = num === "." ? "0." : num;
    return;
  }

  const parts = current.split(/[+−×÷]/);
  const lastPart = parts[parts.length - 1];
  if (num === "." && lastPart.includes(".")) return;

  if (current === "0" && num !== ".") {
    display.innerText = num;
  } else {
    display.innerText += num;
  }
}

function appendOperator(op) {
  const current = display.innerText;
  if (current === "Error") {
    display.innerText = "0" + op;
    return;
  }

  const lastChar = current.slice(-1);
  if (["+", "−", "×", "÷"].includes(lastChar)) {
    display.innerText = current.slice(0, -1) + op;
  } else {
    display.innerText += op;
  }
}

function clearAll() {
  display.innerText = "0";
}

function deleteLast() {
  const current = display.innerText;
  if (current === "Error" || current.length <= 1 || (current.length === 2 && current.startsWith("-"))) {
    display.innerText = "0";
  } else {
    display.innerText = current.slice(0, -1);
  }
}

function calculatePercent() {
  try {
    const expr = display.innerText
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-");
    const val = Function("return " + expr)();
    if (isFinite(val)) {
      display.innerText = String(Math.round((val / 100) * 1e10) / 1e10);
    } else {
      display.innerText = "Error";
    }
  } catch {
    display.innerText = "Error";
  }
}

function toggleSign() {
  const current = display.innerText;
  if (current === "0" || current === "Error") return;

  const match = current.match(/(-?\d+\.?\d*)$/);
  if (match) {
    const num = match[0];
    const prefix = current.slice(0, -num.length);
    const toggled = num.startsWith("-") ? num.slice(1) : "-" + num;
    display.innerText = prefix + toggled;
  }
}

function calculate() {
  try {
    let expr = display.innerText
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-");
    expr = expr.replace(/[+\-*/]$/, "");
    const result = Function("return " + expr)();

    if (!isFinite(result) || isNaN(result)) {
      display.innerText = "Error";
    } else {
      display.innerText = String(Math.round(result * 1e10) / 1e10);
    }
  } catch {
    display.innerText = "Error";
  }
}