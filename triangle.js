function triangle(str,num) {
    for (let i = 0; i < num; i++) {
        let line = "";
        for (let j = 0; j < i + 1; j++) {
            line += str;
        }
       line += "\n";
    }
    return line;
}