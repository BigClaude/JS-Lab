function countUp(n) {

    if (n < 1) {
        return;
    }

    countUp(n - 1);

    console.log(n);
}
countUp(5);