const repeatString = function (string, num) {
  if (num < 0) {
    return "ERROR";
  }
  var concatenated_string = "";
  for (let index = 0; index < num; index++) {
    concatenated_string += string;
  }
  return concatenated_string;
};

// Do not edit below this line
module.exports = repeatString;
