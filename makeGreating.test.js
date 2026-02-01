const makeGreating = require('./makeGreating');

describe('makeGreating function', () => {
  test('creates greeting for John Doe', () => {
    expect(makeGreating('John', 'Doe')).toBe('Hello, John Doe!');
  });
  test('creates greeting for name only', () => {
    expect(makeGreating('Alice')).toBe('Hello, Alice!');
  });
  test('create greating for surname only', () => {
    expect(makeGreating(undefined, 'Doe')).toBe('Hello, ms./mr. Doe!');
  });
  test('throw error if no arguments provided', () => {
    expect(() => makeGreating()).toThrow('No arguments provided');
  });
});
