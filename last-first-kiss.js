function first(arr) {
    if (arr.length > 0) {
        return arr[0];
    }
}
function last(arr) {
    if (arr.length > 0) {
        return arr[arr.length - 1];
    }
}
function kiss(arr) {
    if (arr.length > 0) {
        const arrr = [arr[0], arr[arr.length - 1]];
        return arrr;
    }
}
