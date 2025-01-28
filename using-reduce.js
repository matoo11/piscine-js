function adder(arr, initialValue = 0) {
    return arr.reduce((res, num) => res + num, initialValue);
}
function sumOrMul(arr, initialValue = 0) {
    return arr.reduce((res, num) => {
        return num % 2 === 0 ? res * num : res + num;
    }, initialValue);
}
function funcExec(arr, initialValue) {
    return arr.reduce((res, func) => func(res), initialValue);
}