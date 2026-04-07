const calculate = require('../utils/calc');

describe('Calculation Logic', () => {

  test('adds numbers correctly', () => {
    expect(calculate(2, 3, 'add')).toBe(5);
  });

  test('subtracts numbers correctly', () => {
    expect(calculate(5, 3, 'subtract')).toBe(2);
  });

  test('multiplies numbers correctly', () => {
    expect(calculate(2, 3, 'multiply')).toBe(6);
  });

  test('handles divide correctly', () => {
    expect(calculate(6, 2, 'divide')).toBe(3);
  });

  test('handles divide by zero', () => {
    expect(calculate(6, 0, 'divide')).toBe('error');
  });

});