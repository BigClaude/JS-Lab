//
function compose(f, g) {
    return function(x) {
        return f(g(x));
    };
}

// Function to add 18% tax
const addTax = price => price * 1.18;

// Function to give a 10% discount
const discount = price => price * 0.90;

// Combining the two functions
const priceWithTaxAndDiscount = compose(discount, addTax);
console.log(priceWithTaxAndDiscount(1000));