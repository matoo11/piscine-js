function multiply(a, b) {
    let final = 0;
    let positiveB = Math.abs(b);
    for (let i = 0; i < positiveB; i++) {
        final += a;
    }
    if (b < 0) {
        final = -final;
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
    let remainder = a;
    for (let i = 0; i < num; i++) {
        remainder -= b;
    }
    return remainder;
}
