function triangle(str, num) {
    if (typeof str === 'string' && typeof num === 'number') {
        let line = "";
        for (let i = 0; i < num; i++) {
            for (let j = 0; j < i + 1; j++) {
                line += str;
            }
            line += "\n";
        }
        return line;
    }
    return "";
}