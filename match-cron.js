function matchCron(cron, date) {
    const cronParts = cron.split(' ');
    const cronObj = {
        minute: cronParts[0],
        hour: cronParts[1],
        dayOfMonth: cronParts[2],
        month: cronParts[3],
        dayOfWeek: cronParts[4],
    };
    const minute = date.getMinutes();
    const hour = date.getHours();
    const dayOfMonth = date.getDate();
    const month = date.getMonth() + 1; 
    const dayOfWeek = date.getDay() === 0 ? 7 : date.getDay();
    return ((cronObj.minute === '*' || parseInt(cronObj.minute) === minute) && (cronObj.hour === '*' || parseInt(cronObj.hour) === hour) && (cronObj.dayOfMonth === '*' || parseInt(cronObj.dayOfMonth) === dayOfMonth) && (cronObj.month === '*' || parseInt(cronObj.month) === month) && (cronObj.dayOfWeek === '*' || parseInt(cronObj.dayOfWeek) === dayOfWeek));
}