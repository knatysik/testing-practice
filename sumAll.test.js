const sumAll = require('./sumAll');

describe('sum function', () => {
  it('adds 1 + 2 to equal 3', () => {
    expect(sumAll(1, 2)).toBe(3);
  });
  it('throws an error when a non-number is passed', () => {
    expect(() => sumAll(1, 2, 'etr')).toThrow('value provided is not a number');
  });
  it('handles NaN values', () => {
    expect(() => sumAll(NaN, 2)).toThrow('value provided is not a number');
  });
});
