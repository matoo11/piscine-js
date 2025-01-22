function round(number) {
    if (number >= 0) {
        return floor(number + 0.5);
    } else {
        return ceil(number - 0.5);
    }
}

function ceil(number) {
    const integer = trunc(number);
    if (number > integer) {
        return integer + 1;
    } else {
        return integer;
    }
}

function floor(number) {
    const integer = trunc(number);
    if (number < integer) {
        return integer - 1;
    } else {
        return integer;
    }
}

function trunc(number) {
    if (number === 0) {
        return 0;
    } else if (number < 0) {
        return -trunc(-number);
    } else {
        let exp = 0;
        while (10 ** exp <= number) {
            exp++;
        }

        let result = 0;
        for (let i = exp - 1; i >= 0; i--) {
            const base = 10 ** i;
            while (result + base <= number) {
                result += base;
            }
        }

        return result;
    }
}
