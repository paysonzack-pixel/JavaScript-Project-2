// Reverse string

function reverseString(str) {
  return str.split("").reverse().join("");
}

// Counting Characters

function countCharacters(str) {
  return str.length;
}

// Capitalize Words

function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Array Functions

function findMax(arr) {                 
  return Math.max(...arr);           // Maximum
}
function findMin(arr) {
  return Math.min(...arr);            // Minimum
}
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);             // Sum of Array
}
function filterArray(arr, condition) {                 // filter array based on condition
  return arr.filter(condition);
}

// Mathematical function

function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {                     // Factorial
    result *= i;
  }
  return result;
}

function isPrime(num) {
  if (num <= 1) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {            // Prime number check
    if (num % i === 0) return false;
  }
  return true;
}

function fibonacci(n) {
  let sequence = [0, 1];

  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);        // Fibonacci Sequence
  }

  return sequence.slice(0, n);
}