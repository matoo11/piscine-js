function triangle(str, num) {
    let line = ""; 
    for (let i = 0; i < num; i++) {
        for (let j = 0; j < i + 1; j++) {
            line += str; 
        }
        line += "\n"; 
    }
    return line;
}
console.log(triangle("*", 5));