// function mergeObjects(obj) {
//     return function (obj2) {
//         if (Object.isFrozen(obj)) {
//             return obj2;
//         }
//         return Object.assign(obj, obj2);
//     };
// }

// function transformEntries(func) {
//     return function (data) {
//         return Object.fromEntries(Object.entries(data).map(func));
//     };
// }

// function accumulateEntries(func) {
//     return function (data, init) {
//         return Object.entries(data).reduce(func, init);
//     };
// }

// function filterEntries(filterFunc) {
//     return function (data) {
//         return Object.fromEntries(Object.entries(data).filter(filterFunc));
//     };
// }

// function selectForceUsers(data) {
//     return filterEntries(function ([k, v]) {
//         return v.isForceUser;
//     })(data);
// }

// function calculateTotalScore(data, init) {
//     return accumulateEntries(function (total, [k, v]) {
//         return total + v.shootingScore + v.pilotingScore;
//     })(selectForceUsers(data), init);
// }

// function filterHighScorers(data) {
//     return filterEntries(function ([k, v]) {
//         return v.shootingScore > 80;
//     })(selectForceUsers(data));
// }

// function computeAverageScore(data) {
//     return transformEntries(function ([k, v]) {
//         let newValue = { ...v, averageScore: v.shootingScore + v.pilotingScore / 2 };
//         return [k, newValue];
//     })(data);
// }
function defaultCurry(obj1) {
    return function (obj2) {
        if (Object.isFrozen(obj1)) {
            return obj2;
        }
        return Object.assign(obj1, obj2);
    };
}

function mergeObjects(obj) {
    return function (obj2) {
        if (Object.isFrozen(obj)) {
            return obj2;
        }
        return Object.assign(obj, obj2);
    };
}

function mapCurry(func) {
    return function (data) {
        return Object.fromEntries(Object.entries(data).map(func));
    };
}

function reduceCurry(func) {
    return function (data, init) {
        return Object.entries(data).reduce(func, init);
    };
}

function filterCurry(filterFunc) {
    return function (data) {
        return Object.fromEntries(Object.entries(data).filter(filterFunc));
    };
}

function transformEntries(func) {
    return function (data) {
        return Object.fromEntries(Object.entries(data).map(func));
    };
}

function accumulateEntries(func) {
    return function (data, init) {
        return Object.entries(data).reduce(func, init);
    };
}

function filterEntries(filterFunc) {
    return function (data) {
        return Object.fromEntries(Object.entries(data).filter(filterFunc));
    };
}

export function selectForceUsers(data) {
    const filter = filterEntries(function ([k, v]) {
        return v.isForceUser;
    })(data);
    console.log(filter);  
    return filter;
}

function calculateTotalScore(data, init) {
    return accumulateEntries(function (total, [k, v]) {
        return total + v.shootingScore + v.pilotingScore;
    })(selectForceUsers(data), init);
}

function filterHighScorers(data) {
    return filterEntries(function ([k, v]) {
        return v.shootingScore > 80;
    })(selectForceUsers(data));
}

function computeAverageScore(data) {
    return transformEntries(function ([k, v]) {
        let newValue = { ...v, averageScore: (v.shootingScore + v.pilotingScore) / 2 };
        return [k, newValue];
    })(data);
}

function reduceScore(data, init) {
    return Object.entries(data).reduce((total, [_, v]) => {
        return total + v.shootingScore + v.pilotingScore;
    }, init);
}
