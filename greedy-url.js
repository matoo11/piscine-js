function extractURLs(dataSet) {
    const urlRegex = /https?:\/\/[^\s]+/g;
    return dataSet.match(urlRegex) || [];
}

function countQueryParams(str) {
    const queryString = str.split('?')[1];
    return queryString ? queryString.split('&').length : 0;
}

