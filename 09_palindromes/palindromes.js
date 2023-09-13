import reverseString from "../03_reverseString/reverseString"

const palindromes = function (string) {
  const clean_string = string.replace(/[^a-zA-Z0-9]+/g, "").toLowerCase();
  return reverseString(clean_string) == clean_string;
};


// Do not edit below this line
export default palindromes;
