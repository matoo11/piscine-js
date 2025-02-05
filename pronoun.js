function pronoun(str) {
    const pronoun = ['i', 'you', 'he', 'she', 'it', 'they', 'we'];
    const final = {};
    const arr = str.toLowerCase().split(/\s+/);
    for (let i = 0; i < arr.length; i++) {
        const word = arr[i];
        if (pronoun.includes(word)) {
            if (!final[word]) {
                final[word] = { word: [], count: 0 };
            }
            final[word].count += 1;
            if (i + 1 < arr.length && !pronoun.includes(arr[i + 1])) {
                const filter = arr[i + 1].replace(/[^\w]/g, '');
                final[word].word.push(filter);
            }
        }
    }
    return final;
}

// const ex = 'Using Array Destructuring, you you can iterate through objects easily.';
// console.log(pronoun(ex));
// const EX = 'If he you want to buy something you have to pay.';
// console.log(pronoun(EX));
