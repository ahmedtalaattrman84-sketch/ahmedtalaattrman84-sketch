let x = [5, 10, 4]
let y = [6, 4, 9]
for (let i = 0; i < 3; i++) {
  let start = x[i]
  let end = y[i]
  if (x[i] > y[i]) {
    start = y[i]
    end = x[i]
  }
  let sum = 0
  for (let j = start + 1; j < end; j++) {
    if (j % 2 !== 0) {
      sum = sum + j;
    }
  }
  console.log(sum)
}
