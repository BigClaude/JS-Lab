// Bankacount function
function createBank() {
    // Private list of transactions
    let transactions = [];

    let currentBalance = 0;

    return {
        deposit: function(amount) {
            if (amount > 0) {
                currentBalance += amount;
                transactions.push("Deposited: " + amount);
                console.log("Money deposited successfully.");
            } else {
                console.log("Enter a valid amount.");
            }
        },

        withdraw: function(amount) {
            if (amount > 0 && amount <= currentBalance) {
                currentBalance -= amount;
                transactions.push("Withdrawn: " + amount);
                console.log("Withdrawal successful.");
            } else {
                console.log("Insufficient balance or invalid amount.");
            }
        },

        balance: function() {
            return currentBalance;
        },

        history: function() {
            return [...transactions];
        }
    };
}

// Creating a bank account
const myAccount = createBank();

myAccount.deposit(5000);
myAccount.withdraw(1000);

console.log("Current balance:", myAccount.balance());
console.log("Transaction history:", myAccount.history());