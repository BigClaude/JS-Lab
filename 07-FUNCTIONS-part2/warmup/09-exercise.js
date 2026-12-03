//make discount that rerun function
function makeDiscount(percent) {
    return function(price) {
        return price - (price * percent / 100);
    };
}

// Creating two discount functions
const student = makeDiscount(20);
const blackFriday = makeDiscount(50);

// Testing the discounts
console.log("Student price:", student(1000));
console.log("Black Friday price:", blackFriday(1000));