function filter(array, func) {
    const final = [];
    for (let i = 0; i < array.length; i++) {
        if (func(array[i], i, array)) {
            final.push(array[i]);
        }
    }
    return final;
}
function reject(array, func) {
    const final = [];
    for (let i = 0; i < array.length; i++) {
        if (!func(array[i], i, array)) {
            final.push(array[i]);
        }
    }
    return final;
}
function partition(array, func) {
    const t = [];
    const f = [];
    for (let i = 0; i < array.length; i++) {
        if (func(array[i], i, array)) {
            t.push(array[i]);
        } else {
            f.push(array[i]);
        }
    }
    return [t, f];
}
// const numbers = [1, 2, 3, 5];
// const test = filter(numbers, (num) => num % 2 === 0);
// console.log(test);