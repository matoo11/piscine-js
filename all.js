function all(obj) {
    return new Promise((resolve, reject) => {
        const keys = Object.keys(obj);
        const results = {};
        let completedPromises = 0;
        if (keys.length === 0) {
            resolve(results);
            return;
        }
        const allValues = Object.values(obj).map((value) => {
            if (value instanceof Promise) {
                return value; 
            } else {
                return Promise.resolve(value); 
            }
        });
        Promise.all(allValues)
            .then((values) => {
                values.forEach((value, index) => {
                    results[keys[index]] = value;
                });
                resolve(results);
            })
            .catch(reject);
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