function sum(a, b, ...rest) {
  if (a === undefined) {
    throw new Error('First argument is undefined');
  }
  if (b === undefined) {
    throw new Error('Second argument is undefined');
  }
  if (rest.length > 0) {
    throw new Error('Too many arguments');
  }
  return a + b;
}
module.exports = sum;
