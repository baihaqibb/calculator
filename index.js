const topDisplay = document.querySelector(".top-display");
const mainDisplay = document.querySelector(".main-display");

const numbers = document.querySelectorAll(".number-buttons .numbers");
const operators = document.querySelectorAll(".number-buttons .operators");

const clearBtn = document.querySelector("#clear");
const backspaceBtn = document.querySelector("#backspace");

const decimal = document.querySelector("#decimal");
const evaluate = document.querySelector("#evaluate");

Array.from(numbers).forEach((n) =>
  n.addEventListener("click", (e) => appendNumber(e.target.textContent)),
);

Array.from(operators).forEach((n) =>
  n.addEventListener("click", (e) => appendOperator(e.target.textContent)),
);

let mainDisplayText = "0";
let operator = null;
let firstNum = null;
let secondNum = null;

clearBtn.addEventListener("click", () => clear());
backspaceBtn.addEventListener("click", () => backspace());

decimal.addEventListener("click", () => appendDecimal());

evaluate.addEventListener("click", () => calculateAndDisplay());

const appendNumber = (x) => {
  clearError();
  mainDisplayText = mainDisplayText !== "0" ? mainDisplayText + x : x;
  changeMainDisplay(mainDisplayText);
  if (!operator) firstNum = Number(mainDisplayText);
  else secondNum = Number(mainDisplayText);
};

const appendOperator = (x) => {
  clearError();
  if (secondNum) {
    firstNum = calculate(operator, firstNum, secondNum);
    secondNum = null;
  }
  operator = x;
  mainDisplayText = "0";
  changeTopDisplay(`${firstNum}${operator}`);
};

const appendDecimal = () => {
  if (mainDisplayText.includes(".")) return;
  mainDisplayText += ".";
  changeMainDisplay(mainDisplayText);
  if (!operator) firstNum = Number(mainDisplayText);
  else secondNum = Number(mainDisplayText);
};

const calculateAndDisplay = () => {
  if (operator) {
    secondNum = secondNum ?? Number(mainDisplay.textContent);
    changeTopDisplay(`${firstNum}${operator}${secondNum}=`);
    firstNum = calculate(operator, firstNum, secondNum);
  } else {
    firstNum = firstNum ?? "0";
    changeTopDisplay(`${firstNum}=`);
  }
  mainDisplayText = "0";
  changeMainDisplay(firstNum);
  operator = null;
  secondNum = null;
};

const clear = () => {
  resetDisplays();
  mainDisplayText = "0";
  operator = null;
  firstNum = null;
  secondNum = null;
};

const clearError = () => {
  if (isNaN(firstNum)) {
    clear();
  }
};

const backspace = () => {
  clearError();
  mainDisplayText =
    mainDisplayText.length > 1
      ? mainDisplayText.slice(0, mainDisplayText.length - 1)
      : "0";
  changeMainDisplay(mainDisplayText);
  if (!operator) firstNum = Number(mainDisplayText);
  else secondNum = Number(mainDisplayText);
};

const changeMainDisplay = (string) => {
  mainDisplay.textContent = string;
};

const changeTopDisplay = (string) => {
  topDisplay.textContent = string;
};

const resetDisplays = () => {
  mainDisplay.textContent = "0";
  topDisplay.textContent = "";
};

const calculate = (operator, a, b) => {
  switch (operator) {
    case "+":
      return Math.round((Number(a) + Number(b)) * 1000) / 1000;
    case "-":
      return Math.round((Number(a) - Number(b)) * 1000) / 1000;
    case "*":
      return Math.round(Number(a) * Number(b) * 1000) / 1000;
    case "/":
      if (Number(b) === 0) return "ERROR";
      return Math.round((Number(a) / Number(b)) * 1000) / 1000;
    case null:
      return Number(a);
    default:
      return "ERROR";
  }
};
