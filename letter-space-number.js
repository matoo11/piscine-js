function letterSpaceNumber(str) {
    const regex = /[a-zA-Z] \d(?!\d)(?=\s|[^a-zA-Z0-9]|$)/g;
    return str.match(regex) || [];
}
