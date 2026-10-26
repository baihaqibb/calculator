const topDisplay = document.querySelector(".top-display");
const mainDisplay = document.querySelector(".main-display");

const numbers = document.querySelectorAll(".number-buttons .numbers");
const operators = document.querySelectorAll(".number-buttons .operators");

const decimal = document.querySelector("#decimal");
const evaluate = document.querySelector("#evaluate");

Array.from(numbers).forEach((n) =>
  n.addEventListener("click", (e) => appendNumber(e.target.textContent)),
);

Array.from(operators).forEach((n) =>
  n.addEventListener("click", (e) => appendOperator(e.target.textContent)),
);

let firstNum = "";
let operator = "";
let secondNum = "";
let res = "";

evaluate.addEventListener("click", () => calculateAndDisplay());

const appendNumber = (x) => {
  if (res && isNaN(res)) {
    res = "";
    topDisplay.textContent = "";
  }
  if (!operator) {
    firstNum += x;
    mainDisplay.textContent = firstNum;
  } else {
    secondNum += x;
    mainDisplay.textContent = secondNum;
  }
};

const appendOperator = (x) => {
  if (res && isNaN(res)) {
    res = "";
    topDisplay.textContent = "";
  }
  if (!firstNum && !res) firstNum = "0";
  if (!firstNum && res) firstNum = res;
  if (secondNum) {
    calculateAndDisplay();
    firstNum = res;
    secondNum = "";
  }
  operator = x;
  topDisplay.textContent = `${firstNum}${operator}`;
};

const calculateAndDisplay = () => {
  if (!firstNum) firstNum = res ?? "0";
  if (operator && !secondNum) secondNum = firstNum;
  topDisplay.textContent = `${firstNum}${operator}${secondNum}=`;
  res = calculate(operator, firstNum, secondNum);
  firstNum = "";
  operator = "";
  secondNum = "";
  mainDisplay.textContent = res;
};

const calculate = (operator, a, b) => {
  switch (operator) {
    case "+":
      return Number(a) + Number(b);
    case "-":
      return Number(a) - Number(b);
    case "*":
      return Number(a) * Number(b);
    case "/":
      if (Number(b) === 0) return "ERROR";
      return Number(a) / Number(b);
    case "":
      return Number(a);
    default:
      return "ERROR";
  }
};
