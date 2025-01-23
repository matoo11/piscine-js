function pyramid(depth) {
    let result = '';

    for (let i = 1; i <= depth; i++) {
        for (let j = 1; j <= depth - i; j++) {
            result += ' ';
        }
        for (let k = 1; k <= 2 * i - 1; k++) {
            result += '*';
        }
        result += '\n';
    }
    return result;
}