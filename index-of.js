function indexOf(arr, val, fromIndex = 0) {
    const len = arr.length;
    if (fromIndex < 0)
     fromIndex = Math.max(len + fromIndex, 0);
    for (let i = fromIndex; i < len; i++) {
        if (arr[i] === val) {
            return i;
        }
    }
    return -1;
}
function lastIndexOf(arr, val, fromIndex = arr.length - 1) {
    const len = arr.length;
    if (fromIndex < 0) 
        fromIndex = len + fromIndex;
    fromIndex = Math.min(fromIndex, len - 1);
    for (let i = fromIndex; i >= 0; i--) {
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
