function randomInteger(min, max) {
  if (min > max) {
    let temp = min;
    min = max;
    max = temp;
  }

  return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(randomInteger(1, 10));
console.log(randomInteger(20, 30));
console.log(randomInteger(50, 100));
