function dayOfTheYear(date) {
    if (date.getFullYear() === 1 && date.getMonth() === 0 && date.getDate() === 1) {
        return 1; 
    }
    const first = new Date(date.getFullYear(), 0, 1);
    const diff = date - first;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24)) + 1; 
    return days;
}
