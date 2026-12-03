//Make greeter function
function makeGreeter(greeting) {
    return function(name) {
        return greeting + ", " + name + "!";
    };
}
const english = makeGreeter("Hello");
const kinyarwanda = makeGreeter("Muraho");
const french = makeGreeter("Bonjour");

// OutPut
console.log(english("Aline"));
console.log(kinyarwanda("Aline"));
console.log(french("Aline"));