function map(array, func) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        result.push(func(array[i], i, array));
    }
    return result;
}
function flatMap(array, func) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        const val = func(array[i], i, array);
        if (Array.isArray(val)) {
            result.push(...val);
        } else {
            result.push(val);
        }
    }
    return result;
}
// // Test Case 1: Basic mapping (multiply each number by 2)
// const numbers = [1, 2, 3, 4];
// const doubled = map(numbers, (num) => num * 2);
// console.log(doubled); // Expected: [2, 4, 6, 8]

// // Test Case 2: Mapping with index (add index to each element)
// const withIndex = map(numbers, (num, index) => num + index);
// console.log(withIndex); // Expected: [1, 3, 5, 7]

// // Test Case 3: Mapping strings to their lengths
// const words = ["apple", "banana", "cherry"];
// const lengths = map(words, (word) => word.length);
// console.log(lengths); // Expected: [5, 6, 6]

// // Test Case 4: Mapping with a constant value
// const constant = map(numbers, () => 10);
// console.log(constant); // Expected: [10, 10, 10, 10]

// // Test Case 5: Empty array
// const emptyArray = map([], (num) => num * 2);
// console.log(emptyArray); // Expected: []
// // Test Case 6: Basic flatMap (duplicate each number)
// const numbers2 = [1, 2, 3];
// const duplicated = flatMap(numbers2, (num) => [num, num]);
// console.log(duplicated); // Expected: [1, 1, 2, 2, 3, 3]

// // Test Case 7: flatMap with nested arrays
// const nestedArrays = [[1], [2, 3], [4, 5, 6]];
// const flattened = flatMap(nestedArrays, (arr) => arr);
// console.log(flattened); // Expected: [1, 2, 3, 4, 5, 6]

// // Test Case 8: flatMap with non-array return values
// const mixedValues = flatMap([1, 2, 3], (num) => (num % 2 === 0 ? [num, num] : num));
// console.log(mixedValues); // Expected: [1, 2, 2, 3]

// // Test Case 9: flatMap with empty arrays
// const emptyArrays = flatMap([[1], [], [2, 3]], (arr) => arr);
// console.log(emptyArrays); // Expected: [1, 2, 3]

// // Test Case 10: flatMap on an empty array
// const emptyArrayFlatMap = flatMap([], (num) => [num, num]);
// console.log(emptyArrayFlatMap); // Expected: []