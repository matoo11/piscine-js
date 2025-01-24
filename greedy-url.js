function extractURLs(dataSet) {
    const urlRegex = /https?:\/\/[^\s]+/g;
    return dataSet.match(urlRegex) || [];
}

function countQueryParams(str) {
    const queryString = str.split('?')[1];
    return queryString ? queryString.split('&').length : 0;
}

function getURL(dataSet) {
    return extractURLs(dataSet);
}

function greedyQuery(dataSet) {
    return extractURLs(dataSet).filter(str => countQueryParams(str) >= 3);
}

function notSoGreedy(dataSet) {
    return extractURLs(dataSet).filter(str => {
        const paramCount = countQueryParams(str);
        return paramCount >= 2 && paramCount <= 3;
    });
}
