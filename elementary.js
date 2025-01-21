function multiply(a, b) {
    let result = 0;
    const positiveB = Math.abs(b);
    for (let i = 0; i < positiveB; i++) {
        result += Math.abs(a);
    }
    if ((a < 0 && b >= 0) || (a >= 0 && b < 0)) {
        result = -result;
    }
    return result;
}
function divide(a, b) {
    if (b === 0) return Infinity;
    let quotient = 0;
    let remainder = Math.abs(a);
    while (remainder >= Math.abs(b)) {
        remainder -= Math.abs(b);
        quotient++;
    }
    if ((a < 0 && b >= 0) || (a >= 0 && b < 0)) {
        quotient = -quotient;
    }
    return quotient;
}
function modulo(a, b) {
    if (b === 0) return NaN;
    let remainder = Math.abs(a);
    while (remainder >= Math.abs(b)) {
        remainder -= Math.abs(b);
    }
    if (a < 0) {
        remainder = -remainder;
    }
    return remainder;
}
