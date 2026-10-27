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

let firstNum = "";
let operator = "";
let secondNum = "";
let res = "";

clearBtn.addEventListener("click", () => clear());
backspaceBtn.addEventListener("click", () => backspace());

evaluate.addEventListener("click", () => calculateAndDisplay());

const appendNumber = (x) => {
  clearError();
  if (!operator) {
    firstNum += x;
    changeMainDisplay(firstNum);
  } else {
    secondNum += x;
    changeMainDisplay(secondNum);
  }
};

const appendOperator = (x) => {
  clearError();
  if (!firstNum && !res) firstNum = "0";
  if (!firstNum && res) firstNum = res;
  if (secondNum) {
    calculateAndDisplay();
    firstNum = res;
    secondNum = "";
  }
  operator = x;
  changeTopDisplay(`${firstNum}${operator}`);
};

const calculateAndDisplay = () => {
  if (!firstNum) firstNum = res && res !== "" ? res : "0";
  if (operator && !secondNum) secondNum = firstNum;
  changeTopDisplay(`${firstNum}${operator}${secondNum}=`);
  res = calculate(operator, firstNum, secondNum);
  changeMainDisplay(res);
  firstNum = "";
  operator = "";
  secondNum = "";
};

const clear = () => {
  firstNum = "";
  operator = "";
  secondNum = "";
  res = "";
  resetDisplays();
};

const clearError = () => {
  if (res && isNaN(res)) {
    res = "";
    topDisplay.textContent = "";
  }
};

const backspace = () => {
  if (operator === "" && secondNum === "" && firstNum !== "") {
    firstNum = firstNum.slice(0, firstNum.length - 1);
    changeMainDisplay(firstNum);
  } else if (operator !== "" && secondNum !== "") {
    secondNum = secondNum.slice(0, secondNum.length - 1);
    changeMainDisplay(secondNum);
  }
};

const changeMainDisplay = (string) => {
  mainDisplay.textContent = string === "" ? "0" : string;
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
