function filterShortStateName(arr) {
    return arr.filter(char => char.length < 7);
}

function filterStartVowel(arr) {
    return arr.filter(char => /^[aeiouAEIOU]/.test(char));
}

function filter5Vowels(arr) {
    return arr.filter(str => {
        const vowels = str.match(/[aeiouAEIOU]/g);
        return vowels && vowels.length === 5;
    });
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
    return arr.filter(obj => obj.capital.length >= 8 && !/[aeiouAEIOU]/.test(obj.name[0]) && /[aeiouAEIOU]/.test(obj.tag) && obj.region !== "South");
}