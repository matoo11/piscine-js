function indexOf(arr, val) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === val) {
            return i;
        }
        else { return -1; }
    }
}
function lastIndexOf(arr, val) {
    for (let i = (arr.length - 1); i >= 0; i++) {
        if (arr[i] === val) {
            return i;
        }
        else { return -1; }
    }
}
function includes(arr, val) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === val) {
            return true;
        }
        else { return false; }
    }
}