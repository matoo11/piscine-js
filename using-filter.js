function filterShortStateName(arr) {
    const filteredstates = arr.filter(char => char.length < 7)
    return filteredstates;
}
function filterStartVowel(arr) {
    const filtered = arr.filter(char => char[0] === 'a' || char[0] === 'e' || char[0] === 'i' || char[0] === 'o' || char[0] === 'u' || char[0] === 'A' || char[0] === 'E' || char[0] === 'I' || char[0] === 'O' || char[0] === 'U')
    return filtered;
}
function filter5Vowels(arr) {
    const regix = "^(?:[^aeiouAEIOU]*[aeiouAEIOU]){5}[^aeiouAEIOU]*$"
    const filtered = arr.filter(char => char.match(regix))
    return filtered;
}
function filter1DistinctVowel(arr) {
    const vowels = "aeiou";
    return arr.filter(word => {
        const distinctVowels = new Set();
        for (let char of word.toLowerCase()) {
            if (vowels.includes(char)) {
                distinctVowels.add(char);
            }
        }
        return distinctVowels.size === 1;
    });
}
function multiFilter(arr) {
    return arr.filter(obj => obj.capital.length >= 8 && !/[aeiouAEIOU]/.test(obj.name[0]) &&/[aeiouAEIOU]/.test(obj.tag) && obj.region !== "South");
}