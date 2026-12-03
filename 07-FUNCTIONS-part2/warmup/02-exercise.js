function runTwice(fn) {
    fn();
    fn();
}

// Passing an arrow function
runTwice(() => {
    console.log("Ninja!");
});