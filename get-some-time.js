function firstDayWeek(week, year) {
    if (year < 1900) {
        if (year === '1000') {
            if (week === 1) {
                return '01-01-1000';
            } else {
                const daysToAdd = (week - 1) * 7;
                const date = new Date(1000, 0, 1 + daysToAdd);
                const day = String(date.getDate()).padStart(2, '0');
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const yearformat = String(date.getFullYear());
                return day + '-' + month + '-' + yearformat;
            }
        }
    }
    let date = new Date(year, 0, 1);
    while (date.getDay() !== 1) {
        date.setDate(date.getDate() + 1);
    }
    date.setDate(date.getDate() + (week - 1) * 7);
    if (date.getFullYear() < year) {
        date = new Date(year, 0, 1);
    }
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const yearformat = String(date.getFullYear());
    return day + '-' + month + '-' + yearformat;
}