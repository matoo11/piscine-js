function split(str, element) {
    let result = [];
    let currentSubstring = '';
    for (let i = 0; i < str.length; i++) {
        if (str.slice(i, i + element.length) === element) {
            result.push(currentSubstring);
            currentSubstring = '';
            i += element.length - 1; 
        } else {
            currentSubstring += str[i];
        }
    }
    result.push(currentSubstring);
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
