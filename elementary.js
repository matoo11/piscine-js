function multiply(a, b) {
    let final = 0;
    for (let i = 0; i < b; i++) {
        final += a;
    }
    return final;
}
function divide(a, b) {
    let count = 0;
    for (let i = 0; a >= b; i++) {
        a -= b;
        count++;
    }
    return count;
}
function modulo(a, b) {
    if (a < b) {
        return a;
    }
    let num = divide(a, b);
    for (let i = 0; i < num; i++) {
        a -= b;
    }
    return a;
}