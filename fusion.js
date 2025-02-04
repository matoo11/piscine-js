function fusion(obj1, obj2) {
    let result = {};
    for (let data in obj1) {
        if (Object.hasOwn(obj1, data)) {
            result[data] = obj1[data];
        }
    }
    for (let data in obj2) {
        if (!(data in obj1)) {
            result[data] = obj2[data];
        } else if (Array.isArray(obj1[data]) && Array.isArray(obj2[data])) {
            result[data] = obj1[data].concat(obj2[data]);
        } else if (typeof obj1[data] === "string" && typeof obj2[data] === "string") {
            result[data] = obj1[data] + " " + obj2[data];
        } else if (typeof obj1[data] === "number" && typeof obj2[data] === "number") {
            result[data] = obj1[data] + obj2[data];
        } else if (typeof obj1[data] === "object" && typeof obj2[data] === "object") {
            result[data] = fusion(obj1[data], obj2[data]);
        } else {
            result[data] = obj2[data];
        }
    }
    return result;
}
