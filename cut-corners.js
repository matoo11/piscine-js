function round(input) {
    for (let i = 0; i < input.length; i++) {
        let num = input[i];
        let integerPart = Math.floor(num);
        let decimalPart = num - integerPart;
        if (decimalPart >= 0.5) {
            integerPart = integerPart + 1;
        }
        input[i] = integerPart;
    }
    return input;
}

function ceil(input) {
    for (let i = 0; i < input.length; i++) {
        let num = input[i];
        let integerPart = Math.floor(num);
        let decimalPart = num - integerPart;
        if (decimalPart > 0) {
            integerPart = integerPart + 1;
        }
        input[i] = integerPart;
    }
    return input;
}

function floor(input) {
    for (let i = 0; i < input.length; i++) {
        let num = input[i];
        let integerPart = Math.floor(num);
        if (num < 0 && num !== integerPart) {
            integerPart = integerPart - 1;
        }
        input[i] = integerPart;
    }
    return input;
}

function trunc(input) {
    for (let i = 0; i < input.length; i++) {
        let num = input[i];
        let integerPart = Math.floor(num);
        input[i] = integerPart;
    }
    return input;
}
