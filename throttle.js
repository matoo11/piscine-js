function throttle(func, interval) {
    let state = true;
    return (...inp) => {
        if (state) {
            state = false;
            func(...inp);
            setTimeout(() => state = true, interval);
        }
    };
}

function opThrottle(func, wait, options = {}) {
    let timer = null;
    let lastCall = null;

    return function throttled(...inp) {
        const context = this;
        if (!timer) {
            if (options.leading) {
                func.apply(context, inp);
            } else {
                lastCall = { inp, context };
            }
            startTimer();
        } else {
            lastCall = { inp, context };
        }
    };
    function startTimer() {
        timer = setTimeout(() => {
            timer = null;
            if (lastCall && options.trailing) {
                func.apply(lastCall.context, lastCall.inp);
            }
            lastCall = null;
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
