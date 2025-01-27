function isValid(date) {
    if (date instanceof Date && !isNaN(date)) {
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
    let newDate=new Date();
    if (isValid(date) && date > newDate) {
        return true;
    }
    return false;
}

function isPast(date) {
    let newDate=new Date();
    if (isValid(date) && date < newDate) {
        return true;
    }
    return false;
}