const reverseString = function (input_string) {
  /**
   *
   * @param {string} input_string
   * @returns {string} reversed_string
   */
  let reversed_string = "";
  let current_element = input_string.length - 1;
  for (let index = 0; index < input_string.length; index++) {
    reversed_string += input_string.charAt(current_element);
    current_element -= 1;
  }
  return reversed_string;
};

// Do not edit below this line
module.exports = reverseString;
