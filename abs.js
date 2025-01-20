function isPositive(num) {
    if (typeof num == "int" && num > 0)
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