function pick(obj, data) {
    if (!Array.isArray(data)) {
        data = [data];
    }
    let final = {};
    for (let dta of data) {
        if (dta in obj) {
            final[dta] = obj[dta];
        }
    }
    return final;
}

function omit(obj, data) {
    if (!Array.isArray(data)) {
        data = [data];
    }
    let final = {};
    for (let dta in obj) {
        if (Object.hasOwn(obj, dta) && !data.includes(dta)) {
            final[dta] = obj[dta];
        }
    }
    return final;
}

// const obj = { a: 1, b: 2, c: 3, d: 4 };

// console.log(pick(obj, "a")); // { a: 1 }
// console.log(pick(obj, ["a", "c"])); // { a: 1, c: 3 }
// console.log(pick(obj, "x")); // {}

// console.log(omit(obj, "a")); // { b: 2, c: 3, d: 4 }
// console.log(omit(obj, ["a", "c"])); // { b: 2, d: 4 }
// console.log(omit(obj, "x")); // { a: 1, b: 2, c: 3, d: 4 }
