function debounce(func, delay = 100) {
    let timer;
    return function (...inp) {
        clearTimeout(timer);
        timer = setTimeout(() => func.apply(this, inp), delay);
    };
}
function opDebounce(func, stop, state = false) {
    let timer;
    return function (...inp) {
        clearTimeout(timer);
        const callNow = state && !timer;
        timer = setTimeout(() => {
            timer = null;
            if (!state) 
            func.apply(this, inp);
        }, stop);
        if (callNow) 
        func.apply(this, inp);
    };
}
// const testDebounce = debounce(() => console.log('Debounced!'), 500);
// const testOpDebounce = opDebounce(() => console.log('Immediate Debounce!'), 1000, true);


// function logMessage() {
//     console.log('Debounced function executed!');
//   }
  
//   const debouncedLog = debounce(logMessage, 1000);
  
//   window.addEventListener('resize', debouncedLog);
  

// //   function logMessage() {
// //     console.log('opDebounce function executed!');
// //   }
  
// //   const debouncedImmediate = opDebounce(logMessage, 1000, true);
  
// //   window.addEventListener('scroll', debouncedImmediate);
  