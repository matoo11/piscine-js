function first(arr) {
    if (arr && arr.length > 0) {
        return arr[0];
    }
    return undefined;
}

function last(arr) {
    if (arr && arr.length > 0) {
        return arr[arr.length - 1];
    }
    return undefined;
}

function kiss(arr) {
    if (arr && arr.length > 0) {
        const arrr = [arr[arr.length - 1], arr[0]];
        return arrr;
    }
    return [undefined, undefined];
}
