const sum = require('./sum');

describe('sum function', () => {
  test('adds 1 + 2 to equal 3', () => {
    expect(sum(1, 2)).toBe(3);
  });
  test('adds -1 + 1 to equal 0', () => {
    expect(sum(-1, 1)).toBe(0);
  });
  test('adds 0 + 0 to equal 0', () => {
    expect(sum(0, 0)).toBe(0);
  });
  test('adds 2.5 + 2.5 to equal 5', () => {
    expect(sum(2.5, 2.5)).toBe(5);
  });
  test('adds 2 + undefined to throw error', () => {
    expect(() => sum(2)).toThrow('Second argument is undefined');
  });
  test('adds undefined + 2 to throw error', () => {
    expect(() => sum(undefined, 2)).toThrow('First argument is undefined');
  });
  test('passed more than 2 arguments to throw error', () => {
    expect(() => sum(1, 2, 3)).toThrow('Too many arguments');
  });
});
