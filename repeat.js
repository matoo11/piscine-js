function repeat(str, num) {
    for (let i = 0; i < num; i++) {
        str += str;
    }
    return str;
}