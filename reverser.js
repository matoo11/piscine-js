function reverse(input) {
    if (typeof input === "string") {
        let str = "";
        for (let i = input.length - 1; i >= 0; i--) {
            str += input[i];
        }
        return str;
    }
    if (Array.isArray(input)) {
        let arr = [];
        for (let i = input.length - 1; i >= 0; i--) {
            arr.push(input[i]);
        }
        return arr;
    }
}
