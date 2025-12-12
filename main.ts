/**
 * @author Nicholas Sun
 * @version 1.0.0
 * @date 2025-12-12
 * @fileoverview Starting and ending integers
 */

// Input
const start: number = parseInt(
  prompt("Enter an integer for the start of the range:") || "0",
);
const end: number = parseInt(
  prompt("Enter an integer for the end of the range:") || "0",
);

// Variable for storing inputs
let input: number;

let inside = 0;
let outside = 0;

do {
  input = parseInt(
    prompt("Enter an integer, or 0 to end.") || "0",
  );
  // Check if the number is in the range.
  if (input >= start && input <= end) {
    inside += input;
  } else {
    outside += input;
  }
} while (input != 0);

// Printing
console.log(`Sum of integers inside the range: ${inside}`);
console.log(`Sum of integers outside the range: ${outside}`);

console.log("\nDone.");
