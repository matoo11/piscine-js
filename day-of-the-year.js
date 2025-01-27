function dayOfTheYear(date) {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const diff = date - firstDayOfYear;  
    const days = Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;  
    return days;
}
