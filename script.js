const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let expression = "";

function draw() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;

  ctx.fillStyle = "white";
  ctx.font = "bold 36px sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  ctx.fillText(expression || "0", canvas.width - 20, canvas.height / 2);
}

function lastChar() {
  return expression.slice(-1);
}

function isOperator(ch) {
  return "+-*/".includes(ch);
}

function clearError() {
  if (expression === "Error") {
    expression = "";
  }
}

function inputDigit(digit) {
  clearError();
  expression += digit;
  draw();
}

function inputDecimal() {
  clearError();

  const currentNumber = expression.split(/[+\-*/]/).pop();

  if (currentNumber.includes(".")) return;

  if (currentNumber === "") {
    expression += "0";
  }

  expression += ".";
  draw();
}

function inputOperator(op) {
  clearError();

  if (expression === "") return;

  if (isOperator(lastChar()) || lastChar() === ".") {
    expression = expression.slice(0, -1) + op;
  } else {
    expression += op;
  }

  draw();
}

function percent() {
  clearError();

  const match = expression.match(/(\d*\.?\d+)$/);
  if (!match) return;

  const number = match[1];
  const rest = expression.slice(0, -number.length);

  expression = rest + String(Number(number) / 100);
  draw();
}

function clearEntry() {
  if (expression === "Error") {
    clearAll();
    return;
  }

  expression = expression.slice(0, -1);
  draw();
}

function clearAll() {
  expression = "";
  draw();
}

function calculate() {
  let expr = expression;
  while (expr !== "" && isOperator(expr.slice(-1))) {
    expr = expr.slice(0, -1);
  }

  if (expr === "") return;

  const result = evaluate(expr);

  if (result === null) {
    expression = "Error";
  } else {
    expression = String(result);
  }

  draw();
}

function evaluate(expr) {
  const tokens = expr.match(/(\d+\.?\d*|\.\d+|[+\-*/])/g);
  if (!tokens) return null;

  const stack = [Number(tokens[0])];

  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i];
    const value = Number(tokens[i + 1]);

    if (Number.isNaN(value)) return null;

    if (op === "*") {
      stack.push(stack.pop() * value);
    } else if (op === "/") {
      if (value === 0) return null;
      stack.push(stack.pop() / value);
    } else {
      stack.push(op === "-" ? -value : value);
    }
  }

  const total = stack.reduce((sum, n) => sum + n, 0);

  if (!Number.isFinite(total)) return null;

  return Math.round(total * 1e10) / 1e10;
}

function handleButton(value) {
  switch (value) {
    case "AC":
      clearAll();
      break;

    case "CLR":
      clearEntry();
      break;

    case "%":
      percent();
      break;

    case "/":
      inputOperator("/");
      break;

    case "x":
      inputOperator("*");
      break;

    case "-":
      inputOperator("-");
      break;

    case "+":
      inputOperator("+");
      break;

    case "=":
      calculate();
      break;

    case "+=":
      calculate();
      break;

    case ".":
      inputDecimal();
      break;

    default:
      if (/^\d$/.test(value)) {
        inputDigit(value);
      }
      break;
  }
}

document.querySelectorAll("section button").forEach((button) => {
  button.addEventListener("click", () => {
    handleButton(button.textContent.trim());
  });
});

window.addEventListener("load", draw);
