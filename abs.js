function isPositive(num) {
    if (Number.isInteger(num) && num > 0)
        return true;
    return false;
}
function abs(num) {
    let state = isPositive(num);
    if (state) {
        return num;
    }
    return num *= -1;
}