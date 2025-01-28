function fold(array, func, total) {
    for (var i = 0; i < array.length; i++) {
        total = func(total, array[i], i, array);
    }
    return total;
}

function foldRight(array, func, total) {
    for (var i = array.length - 1; i >= 0; i--) {
        total = func(total, array[i], i, array);
    }
    return total;
}

function reduce(array, func) {
    let total = array[0];
    for (var i = 1; i < array.length; i++) {
        total = func(total, array[i], i, array);
    }
    return total;
}

function reduceRight(array, func) {
    let total = array[array.length - 1];
    for (var i = array.length - 2; i >= 0; i--) {
        total = func(total, array[i], i, array);
    }
    return total;
}