//called onece function
function once(fn) {
    let alreadyCalled = false;

    return function() {
        if (!alreadyCalled) {
            alreadyCalled = true;
            return fn();
        }
    };
}

// Creating a payment function
const pay = once(() => {
    console.log("Payment successful!");
});

// Calling the payment function 
pay();
pay();