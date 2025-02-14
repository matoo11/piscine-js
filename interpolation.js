function interpolation({ step = 0, start = 0, end = 0, callback = () => {}, duration = 0 } = {}) {
    const delta = (end - start) / step;
    const interval = duration / step;
    let x = start;
    let i = 0;
    const timer = setInterval(() => {
        if (i++ >= step) 
        return clearInterval(timer);
        const y = interval * (i);
        callback([x, y]);
        x += delta;
    }, interval);
}

// interpolation({
//     step: 5,
//     start: 0,
//     end: 100,
//     duration: 1000,
//     callback: ([x, y]) => {
//         console.log(`x: ${x}, y: ${y}ms`);
//     },
// });