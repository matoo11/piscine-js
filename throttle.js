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

function opThrottle(func, wait, option = {}) {
    let timer = null, last = null;
    function setTimer() {
        timer = setTimeout(() => {
            timer = null;
            if (last && option.trailing) {
                func.apply(last.context, last.inp);
                setTimer();
            }
            last = null;
        }, wait);
    }
    return function throttll(...inp) {
        if (timer === null) {
            option.leading ? func.apply(this, inp) : last = { inp, context: this };
            setTimer();
        } else {
            last = { inp, context: this };
        }
    };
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
