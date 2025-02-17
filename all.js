async function all(obj) {
    if (Object.keys(obj).length === 0) {
        return {}; 
    }
    const keys = Object.keys(obj);
    const allValues = Object.values(obj).map((value) => {
        if (value instanceof Promise) {
            return value; 
        } else {
            return Promise.resolve(value); 
        }
    });
    return Promise.all(allValues).then((values) => {
        const final = {};
        keys.forEach((key, i) => {
            final[key] = values[i]; 
        });
        return final;
    });
}
// Promise.all = undefined
// const promise1 = Promise.resolve(3);
// const promise2 = 42;
// const promise3 = new Promise((resolve, reject) => {
//   setTimeout(resolve, 100, 'foo');
// });

// Promise.all([promise1, promise2, promise3]).then((values) => {
//   console.log(values);
// });