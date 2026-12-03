// arrow function with calcfucntion
function calculate(a, b, operation) {
    return operation(a, b);
}

// Addition
console.log(calculate(10, 5, (a, b) => a + b));

// Subtraction
console.log(calculate(10, 5, (a, b) => a - b));

// Multiplication
console.log(calculate(10, 5, (a, b) => a * b));

// Division
console.log(calculate(10, 5, (a, b) => a / b));