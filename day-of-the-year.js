function dayOfTheYear(date) {
    const firstday = new Date(date.getFullYear(), 0, 1);
    const limit = date - firstday;
    const days = Math.floor(limit / (1000 * 60 * 60 * 24)) + 1;
    return days;
}