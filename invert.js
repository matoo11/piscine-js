function invert(obj) {
    let result = {};
    for (let data in obj) {
        if (obj.hasOwnProperty(data)) {
            result[obj[data]] = data;
        }
    }
    return result;
}
// const test = { 0: 1, 1: 0, 1010: -10 };
// const result = invert(test);
// console.log(result); 
