// let num1 = parseFloat(prompt("Enter the first number:"));
// let num2 = parseFloat(prompt("Enter the second number:"));

// let sum = num1 + num2;
// let difference = num1 - num2;
// let product = num1 * num2;
// let quotient = num2 !== 0 ? num1 / num2 : "undefined (division by zero)";

// let output = `Results:
// Sum: ${sum}
// Difference: ${difference}
// Product: ${product}
// Quotient: ${quotient}`;

// alert(output);



//Q2
// let numbers = [12, 45, 7, 29, 33];

// let largest = Math.max(...numbers);
// let smallest = Math.min(...numbers);

// let ascending = [...numbers].sort((a, b) => a - b);
// let descending = [...numbers].sort((a, b) => b - a);

// console.log("Original Array:", numbers);
// console.log("Largest Number:", largest);
// console.log("Smallest Number:", smallest);
// console.log("Ascending Order:", ascending);
// console.log("Descending Order:", descending);

//Q4
// let student = {
//   name: "Akshita",
//   age: 20,
//   grades: 85
// };

// student.class = "B.Tech CSE";
// student.grades = 90;

// for (let key in student) {
//   console.log(key + ": " + student[key]);
// }


function processArray(numbers) {
  let result = numbers
    .filter(num => num % 2 === 0)
    .map(num => num * 2)
    .reduce((sum, num) => sum + num, 0);

  return result;
}
let inputArray = [1, 2, 3, 4, 5, 6];
let finalSum = processArray(inputArray);
console.log("Final Sum:", finalSum);


