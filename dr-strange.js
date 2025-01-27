function addWeek(date) {
    const start = new Date('0001-01-01');
    const daysSinceEpoch = Math.floor((date - start) / (1000 * 60 * 60 * 24));
    const dayIndex = daysSinceEpoch % 14;
    const days = [
        'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
        'secondMonday', 'secondTuesday', 'secondWednesday', 'secondThursday', 'secondFriday', 'secondSaturday', 'secondSunday'
    ];
    return days[dayIndex];
}

function timeTravel({ date, hour, minute, second }) {
    const finalDate = new Date(date); 
    finalDate.setHours(hour);
    finalDate.setMinutes(minute);
    finalDate.setSeconds(second);
    return finalDate;
}