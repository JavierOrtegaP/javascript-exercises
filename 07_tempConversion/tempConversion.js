const convertToCelsius = function (degrees_fahrenheit) {
  return +(((degrees_fahrenheit - 32) * 5) / 9).toFixed(1);
};

const convertToFahrenheit = function (degrees_celsius) {
  return +((degrees_celsius * 9) / 5 + 32).toFixed(1);
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit,
};
