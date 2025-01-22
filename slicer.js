function slice(str, index, opIndex) {
    if (typeof str !== 'string' && !Array.isArray(str)) {
        return str;
    }
    const length = str.length;
    if (index === undefined) {
        index = 0;
    } else if (index < 0) {
        index = Math.max(length + index, 0);
    } else {
        index = Math.min(index, length);
    }
    if (opIndex === undefined) {
        opIndex = length;
    } else if (opIndex < 0) {
        opIndex = Math.max(length + opIndex, 0);
    } else {
        opIndex = Math.min(opIndex, length);
    }
    if (index > opIndex) {
        if (typeof str === 'string') {
            return '';
        } else {
            return [];
        }
    }
    let result;
    if (typeof str === 'string') {
        result = '';
    } else {
        result = [];
    }
    for (let i = index; i < opIndex; i++) {
        if (typeof str === 'string') {
            result += str[i];
        } else {
            result.push(str[i]);
        }
    }
    return result;
}