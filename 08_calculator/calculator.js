const { smaller } = require("mathjs");

const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  const sorted = a < b ? [a, b] : [b, a];
  return sorted[1] - sorted[0];
};

const sum = function (array) {
  var sum_elements = 0;
  while (array.length > 0) {
    sum_elements += array.pop();
  }
  return sum_elements;
};

const multiply = function (array) {
  var mult_elements = 1;
  while (array.length > 0) {
    mult_elements *= array.pop();
  }
  return mult_elements;
};

const power = function (a, b) {
  return Math.pow(a, b);
};

const factorial = function (int) {
  if (int === 0) {
    return 1;
  }
  var factorial_value = 1;
  for (let index = int; index >= 1; index--) {
    factorial_value = factorial_value * index;
  }
  return factorial_value;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial,
};
