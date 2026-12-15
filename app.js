const output = document.querySelector("#output");

function show(lines) {
  output.textContent = lines.join("\n");
}

function runVariables() {
  var first = 10;
  let second = 20;
  const third = 30;

  var first = 99;
  second = 25;

  show([
    `var first: ${first}`,
    `let second: ${second}`,
    `const third: ${third}`,
    "var can be redeclared.",
    "let can be reassigned.",
    "const cannot be reassigned.",
  ]);
}

function runHoisting() {
  const lines = [];

  lines.push(`var before declaration: ${typeof value}`);
  var value = 100;
  lines.push(`var after declaration: ${value}`);

  try {
    console.log(letValue);
  } catch (error) {
    lines.push(`let error: ${error.name}`);
  }
  let letValue = 200;

  try {
    console.log(constValue);
  } catch (error) {
    lines.push(`const error: ${error.name}`);
  }
  const constValue = 300;

  show(lines);
}

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

function runDeclarations() {
  show([
    `Addition: ${add(20, 10)}`,
    `Subtraction: ${subtract(20, 10)}`,
    `Multiplication: ${multiply(20, 10)}`,
    `Division: ${divide(20, 10)}`,
  ]);
}

function runExpressions() {
  const lines = [];

  try {
    expressionAdd(20, 10);
  } catch (error) {
    lines.push(`Before initialization: ${error.name}`);
  }

  const expressionAdd = (a, b) => a + b;
  const expressionSubtract = (a, b) => a - b;
  const expressionMultiply = (a, b) => a * b;
  const expressionDivide = (a, b) => a / b;

  lines.push(`Addition: ${expressionAdd(20, 10)}`);
  lines.push(`Subtraction: ${expressionSubtract(20, 10)}`);
  lines.push(`Multiplication: ${expressionMultiply(20, 10)}`);
  lines.push(`Division: ${expressionDivide(20, 10)}`);

  show(lines);
}

function runCalculator() {
  const first = Number(document.querySelector("#first-number").value);
  const second = Number(document.querySelector("#second-number").value);

  if (Number.isNaN(first) || Number.isNaN(second)) {
    show(["Please enter two valid numbers."]);
    return;
  }

  const lines = [
    `Addition: ${add(first, second)}`,
    `Subtraction: ${subtract(first, second)}`,
    `Multiplication: ${multiply(first, second)}`,
  ];

  if (second === 0) {
    lines.push("Division: Cannot divide by zero.");
  } else {
    lines.push(`Division: ${divide(first, second)}`);
  }

  show(lines);
}

const exercises = {
  variables: runVariables,
  hoisting: runHoisting,
  declarations: runDeclarations,
  expressions: runExpressions,
  calculator: runCalculator,
};

document.querySelectorAll("[data-exercise]").forEach((button) => {
  button.addEventListener("click", () => {
    exercises[button.dataset.exercise]();
  });
});

document.querySelector("#clear-output").addEventListener("click", () => {
  output.textContent = "Choose an exercise to begin.";
});
