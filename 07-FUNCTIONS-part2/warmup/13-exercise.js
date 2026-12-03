// Function to calculate power
function power(base, exp) {
    if (exp === 0) {
        return 1;
    }

    return base * power(base, exp - 1);
}

// Function to calculate the sum from 1 to n
function sumTo(n) {
    if (n === 1) {
        return 1;
    }
    return n + sumTo(n - 1);
}
console.log(power(2, 3));
console.log(sumTo(5));//
