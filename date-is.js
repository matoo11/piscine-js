function isValid(date) {
    if (date instanceof Date && !isNaN(date)) {
        return true;
    }
    if (typeof date === 'number' && !isNaN(new Date(date))) {
        return true;
    }
    return false;
}

function isAfter(date1, date2) {
    if (isValid(date1) && isValid(date2) && date1 > date2) {
        return true;
    }
    return false;
}

function isBefore(date1, date2) {
    if (isValid(date1) && isValid(date2) && date1 < date2) {
        return true;
    }
    return false;
}

function isFuture(date) {
    const newDate = new Date();
    if (isValid(date) && date > newDate) {
        return true;
    }
    return false;
}

function isPast(date) {
    const newDate = new Date();
    if (isValid(date) && date < newDate) {
        return true;
    }
    return false;
}