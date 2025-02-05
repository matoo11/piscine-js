function deepCopy(input) {
    if (Array.isArray(input)) {
        return input.map(deepCopy);
    } else if (input !== null && typeof input === 'object') {
        if (input instanceof RegExp) {
            return new RegExp(input);
        }
        if (typeof input === 'function') {
            return input; 
        }
        const output = {};
        for (let k in input) {
            if (input.hasOwnProperty(k)) {
                output[k] = deepCopy(input[k]);
            }
        }
        return output;
    } else {
        return input;
    }
}
// console.log(deepCopy("ali"))
// console.log(deepCopy({ name: "jaffarb7la" })) 