const removeFromArray = function (initial_array, ...unwanted_elements) {
  /**
   *
   * @param {array} initial_array
   * @param {array} unwanted_elements
   * @returns {array} modified_array
   */
  return initial_array.filter((x) => !unwanted_elements.includes(x));
};

// Do not edit below this line
module.exports = removeFromArray;
