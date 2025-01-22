function split(inputStr, delimiter) {
    if (delimiter === undefined) return [inputStr];
    
    const output = [];
    let currentIndex = 0;
    let foundAtIndex = -1;
  
    if (delimiter === '') {
      for (let idx = 0; idx < inputStr.length; idx++) {
        output.push(inputStr[idx]);
      }
      return output;
    }
  
    for (let idx = 0; idx <= inputStr.length - delimiter.length; idx++) {
      let isMatch = true;
      for (let j = 0; j < delimiter.length; j++) {
        if (inputStr[idx + j] !== delimiter[j]) {
          isMatch = false;
          break;
        }
      }
      if (isMatch) {
        output.push(inputStr.substring(currentIndex, idx));
        currentIndex = idx + delimiter.length;
        idx = currentIndex - 1;
      }
    }
  
    output.push(inputStr.substring(currentIndex));
    return output;
}

function join(elements, delimiter = ',') {
    if (elements.length === 0) return '';
  
    let joinedString = '' + elements[0];
    for (let idx = 1; idx < elements.length; idx++) {
      joinedString += delimiter + elements[idx];
    }
  
    return joinedString;
}
