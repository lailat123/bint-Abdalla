//
 
  // 1
   let num = 6;
if (num % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}
// 2
let a = 10, b = 5, op = "+ , - , * , /";
if (op === "+") console.log(a + b);
else if (op === "-") console.log(a - b);
else if (op === "*") console.log(a * b);
else if (op === "/") console.log(a / b);
else console.log("Invalid operator");
// 3
let num1 =12;
let num2 = 3;
let num3 = 10;
let max_no
if (num1 >= num2 && num1 >= num3){
max_no= num1}else if (num2 >= num1 && num2 >= num1){
max_no = num2}else{
max_no = num3
}
console.log(max_no)
// 4

let n = 9;
for (let i = 1; i <= 10; i++) {
  console.log(`${n} x ${i} = ${n * i}`);
}

// 5
let N = 10, sum = 0;
for (let i = 1; i <= N; i++) {
  sum += i;
}
console.log("Sum:", sum);


    
