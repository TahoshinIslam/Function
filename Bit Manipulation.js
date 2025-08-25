function countSetBits(n) {
  let count = 0;
  while (n) {
    count += n & 1;
    n >>= 1;
  }
  return count;
}

console.log(countSetBits(1101)); // Binary: 1101 → 5
console.log(countSetBits(1011)); // Binary: 1011 → 8
