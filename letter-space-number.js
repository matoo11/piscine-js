function letterSpaceNumber(str) {
    const regex = /[a-zA-Z] \d(?!\d)/g;
    return str.match(regex) ||[];
}
