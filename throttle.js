function throttle(func, interval) {
    let enableCall = true;

    return (...inp) => {
        if (!enableCall)
            return;

        enableCall = false;
        func.apply(this, inp);
        setTimeout(() => enableCall = true, interval);
    };
}

function opThrottle(func, wait, options = {}) {
    let timer = null;
    let lastCall = null;

    return function throttled(...inp) {
        if (!timer) {
            if (options.leading !== false) {
                func.apply(this, inp);
            } else {
                lastCall = { inp, context: this };
            }
            startTimer();
        } else {
            lastCall = { inp, context: this };
        }
    };
    function startTimer() {
        timer = setTimeout(() => {
            timer = null;
            if (lastCall && options.trailing !== false) {
                func.apply(lastCall.context, lastCall.inp);
                lastCall = null;
            }
        }, wait);
    }
}


//   const func = () => console.log('Hello');
// const throttledFunc = throttle(func, 1000);
//   throttledFunc(); // First call
// throttledFunc(); // Second call (ignored)
// throttledFunc(); // Third call (ignored)


// const func = () => console.log('Hello');
// const throttledFunc = opThrottle(func, 1000, { leading: true });
// throttledFunc(); // First call (executed immediately)
// throttledFunc(); // Second call (ignored)
// throttledFunc(); // Third call (ignored)