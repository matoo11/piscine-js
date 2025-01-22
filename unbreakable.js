function split(str, element) {
    let result = [];
    let start = 0;

    while (start < str.length) {
        let index = str.indexOf(element, start);
        if (index === -1) {
            result.push(str.slice(start));
            break;
        }

        result.push(str.slice(start, index));
        start = index + element.length;
    }
    if (str[str.length - element.length] === element) {
        result.push('');
    }
    return result;
}

function join(arr, element) {
    let result = '';
    for (let i = 0; i < arr.length; i++) {
        if (i > 0) {
            result += element;
        }
        result += arr[i];
    }
    return result;
}
