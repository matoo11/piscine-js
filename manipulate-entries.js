function filterEntries(obj, func) {
    return Object.fromEntries(Object.entries(obj).filter(func));
}

function mapEntries(obj, func) {
    return Object.fromEntries(Object.entries(obj).map(entry => {
        let k = func(entry)[0];
        let v = func(entry)[1];
        return [k, v];
    }));
}

function reduceEntries(obj, func, start) {
    let entr = Object.entries(obj);
    let result;

    if (start === undefined) {
        result = entr[0];
        for (let i = 1; i < entr.length; i++) {
            result = func(result, entr[i]);
        }
    } else {
        result = start;
        for (let i = 0; i < entr.length; i++) {
            result = func(result, entr[i]);
        }
    }

    return result;
}

function totalCalories(obj) {
    let total = reduceEntries(obj, (prev, [k, v]) => {
        return prev + (nutritionDB[k].calories / 100) * v;
    }, 0);

    return +total.toFixed(1);
}

function lowCarbs(obj) {
    return filterEntries(obj, ([k, v]) => {
        if ((nutritionDB[k].carbs / 100) * v <= 50) {
            return true;
        }
        return false;
    });
}

function cartTotal(obj) {
    return Object.fromEntries(Object.entries(obj).map(([k, v]) => {
        let nutritionValues = Object.fromEntries(Object.keys(nutritionDB[k]).map(p => {
            let calculatedValue = (nutritionDB[k][p] / 100) * v;
            return [p, +calculatedValue.toFixed(3)];
        }));

        return [k, nutritionValues];
    }));
}
