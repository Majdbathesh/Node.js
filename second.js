const max = 237;

for (let i = 2; i < max; i++) {
  let isPrime = true;

  
  for (let d = 2; d * d <= i; d++) {
    if (i % d === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) console.log(i);
}
