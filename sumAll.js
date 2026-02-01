function sumAll(...params) {
  let sum = 0;
  params.forEach((item) => {
    if (typeof item === 'number' && item === item) {
      sum += item;
    } else {
      throw new Error('value provided is not a number');
    }
  });

  return sum;
}
module.exports = sumAll;
