const urdun = document.getElementById("urdun");

let firstNumber = 0;
let secondNumber = 0;
let action = null;

const getNumber = (number) => {
  if (action) {
    secondNumber = secondNumber * 10 + number;
    urdun.textContent = secondNumber;
  } else {
    firstNumber = firstNumber * 10 + number;
    urdun.textContent = firstNumber;
  }
};

const getAction = (uildel) => {
  action = uildel;
};

const showHariu = () => {
  let hariu = 0;

  if (action === "nemeh") {
    hariu = firstNumber + secondNumber;
  } else if (action === "hasah") {
    hariu = firstNumber - secondNumber;
  } else if (action === "urjeh") {
    hariu = firstNumber * secondNumber;
  } else if (action === "huvaah") {
    if (secondNumber === 0) {
      urdun.textContent = "Aldaa";
      clearAll(false);
      return;
    }
    hariu = firstNumber / secondNumber;
  } else {
    return;
  }

  urdun.textContent = hariu;
  action = null;
  firstNumber = hariu;
  secondNumber = 0;
};

const clearAll = (show = true) => {
  firstNumber = 0;
  secondNumber = 0;
  action = null;
  if (show) urdun.textContent = "";
};
