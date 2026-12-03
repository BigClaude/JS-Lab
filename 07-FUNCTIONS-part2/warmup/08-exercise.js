//creating counter function
function createCounter(start, step) {
    let count = start;

    return {
        next: function() {
            count += step;
            return count;
        },

        reset: function() {
            count = start;
            return count;
        },

        value: function() {
            return count;
        }
    };
}

// Creating a counter
const counter = createCounter(5, 2);

console.log(counter.value());
console.log(counter.next());
console.log(counter.next());
console.log(counter.reset());