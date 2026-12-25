function divide(a, b) {
  return a / b;
}

function multiply(a, b) {
  return a * b;
}

function average(values) {
  let total = 0;
  for (const value of values) {
    total += value;
  }
  return divide(total, values.length);
}

module.exports = { divide, multiply, average };
