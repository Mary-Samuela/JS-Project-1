// This function returns a function that always returns the string passed to it
function redundant(str) {
  return function () {
    return str;
  };
}
// This function adds two numbers and returns the result
function addition(a, b) {
  return a + b;
}

// This function shifts the number x to the left by y bits
function shiftToLeft(x, y) {
  return x * 2 ** y;
}
