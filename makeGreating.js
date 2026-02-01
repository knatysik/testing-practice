function makeGreating(firstName, lastName, ...rest) {
  if (firstName === undefined && lastName === undefined) {
    throw new Error('No arguments provided');
  }
  if (lastName === undefined) {
    return `Hello, ${firstName}!`;
  }
  if (firstName === undefined) {
    return `Hello, ms./mr. ${lastName}!`;
  }
  return `Hello, ${firstName} ${lastName}!`;
}
module.exports = makeGreating;
