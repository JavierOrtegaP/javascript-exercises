const { typeOf } = require("mathjs");

const are_numbers = function (number_1, number_2) {
  // Check if inputs are the correct type.

  return typeOf(number_1) == "number" && typeOf(number_2) == "number";
};

const is_any_negative = function (integer_1, integer_2) {
  // Check if either number is negative.

  return integer_1 < 0 || integer_2 < 0;
};

const smaller_first = function (number_1, number_2) {
  // Switch the order of the integers if necessary.

  return number_1 > number_2 ? [number_2, number_1] : [number_1, number_2];
};

const sumAll = function (integer_1, integer_2) {
  // sum all the integers in the range between integer_1 and integer_2 including both

  if (!are_numbers(integer_1, integer_2)) {
    return "ERROR";
  }

  if (is_any_negative(integer_1, integer_2)) {
    return "ERROR";
  }

  [integer_1, integer_2] = smaller_first(integer_1, integer_2);

  // Calculate the sum of all integers in the range.
  let sum = 0;
  for (let index = integer_1; index <= integer_2; index++) {
    sum += index;
  }

  return sum;
};

// Do not edit below this line
module.exports = sumAll;
