//mobilemoney wallet

function createWallet(owner, pin) {
    // Declaring private variables
    let walletPin = pin;
    let money = 0;
    let transactions = [];
    let wrongAttempts = 0;
    let locked = false;

    // Function for calculating the sending fee.
    function feeFor(amount) {
        return amount * 0.02; // 2% fee
    }

    // Check whether the PIN is correct.
    function checkPin(enteredPin) {
        if (locked) {
            console.log("Wallet is locked!");
            return false;
        }

        if (enteredPin !== walletPin) {
            wrongAttempts++;

            console.log("Wrong PIN!");

            if (wrongAttempts >= 3) {
                locked = true;
                console.log("Your wallet has been locked.");
            }

            return false;
        }

        wrongAttempts = 0;
        return true;
    }

    return {
        // Add money to the wallet.
        deposit: function(amount) {
            if (locked) {
                console.log("Wallet is locked!");
                return;
            }

            if (amount <= 0) {
                console.log("Enter a valid amount.");
                return;
            }

            money += amount;

            transactions.push({
                type: "Deposit",
                amount: amount
            });

            console.log(amount + " RWF deposited successfully.");
        },

        // Send money to another person.
        send: function(amount, to, enteredPin) {
            if (!checkPin(enteredPin)) {
                return;
            }

            if (amount <= 0 || amount + feeFor(amount) > money) {
                console.log("Insufficient funds or invalid amount.");
                return;
            }

            let fee = feeFor(amount);
            let total = amount + fee;

            money -= total;

            transactions.push({
                type: "Send",
                receiver: to,
                amount: amount,
                fee: fee,
                total: total
            });

            console.log("You sent " + amount + " RWF to " + to);
            console.log("Transaction fee: " + fee + " RWF");
        },

        // Check the wallet balance.
        balance: function(enteredPin) {
            if (!checkPin(enteredPin)) {
                return;
            }

            return money;
        },

        // Display transaction history.
        statement: function(enteredPin) {
            if (!checkPin(enteredPin)) {
                return;
            }

            // Return a copy so outside code cannot change history.
            return transactions.map(transaction => ({ ...transaction }));
        }
    };
}

// Creating a wallet.
const myWallet = createWallet("Aline", "1234");

// Testing the wallet.
myWallet.deposit(10000);

myWallet.send(2000, "John", "1234");

console.log("Remaining balance:",
    myWallet.balance("1234"));

console.log("Transaction statement:",
    myWallet.statement("1234"));

// Proving that private information is protected.
console.log(myWallet.walletPin); // undefined
console.log(myWallet.pin);       // undefined
console.log(myWallet.money);     // undefined
console.log(myWallet.transactions); // undefined
