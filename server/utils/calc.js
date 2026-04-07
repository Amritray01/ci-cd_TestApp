function calculate(num1, num2, operation) {
  switch (operation) {
    case 'add':
      return num1 + num2;

    case 'subtract':
      return num1 - num2;

    case 'multiply':
      return num1 * num2;

    case 'divide':
      if (num2 === 0) return 'error';
      return num1 / num2;

    default:
      return null;
  }
}

module.exports = calculate;