function round(input) {
    for (let i = 0; i < input.length; i++) {
        let num = input[i];
        let integerPart = num - (num % 1);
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
        let integerPart = num - (num % 1);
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
        let integerPart = num - (num % 1);
        let decimalPart = num - integerPart;
        if (decimalPart > 0) {
            integerPart = integerPart + 1;
        } else if (decimalPart < 0) {
            integerPart = integerPart - 1;
        }
        input[i] = integerPart;
    }
    return input;
}

function trunc(input) {
    for (let i = 0; i < input.length; i++) {
        let num = input[i];
        let integerPart = num - (num % 1);
        let decimalPart = num - integerPart;
        if (decimalPart > 0) {
            integerPart = integerPart + 1;
        } else if (decimalPart < 0) {
            integerPart = integerPart - 1;
        }
        input[i] = integerPart;
    }
    return input;
}
