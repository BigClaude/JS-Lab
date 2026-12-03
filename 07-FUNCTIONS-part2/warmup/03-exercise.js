function sumAll(...nums) {
    let total = 0;

    for (let num of nums) {
        total += num;
    }

    return total;
}

function average(...nums) {
    if (nums.length === 0) {
        return 0;
    }

    let total = sumAll(...nums);
    return total / nums.length;
}

console.log(sumAll(10, 20, 30));
console.log(average(10, 20, 30));