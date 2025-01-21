function indexOf(arr, val, fromIndex = 0) {
    if (fromIndex < 0) fromIndex = Math.max(0, arr.length + fromIndex);
    for (let i = fromIndex; i < arr.length; i++) {
        if (arr[i] === val) {
            return i;
        }
    }
    return -1;
}
function lastIndexOf(arr, val) {
    for (let i = arr.length - 1; i >= 0; i--) {
        if (arr[i] === val) {
            return i;
        }
    }
    return -1;
}
function includes(arr, val) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === val) {
            return true;
        }
    }
    return false;
}
