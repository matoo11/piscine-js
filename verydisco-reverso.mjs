import fs from 'fs/promises';

const fileName = process.argv[2];
const content = await fs.readFile(fileName, 'utf8');
const words = content.split(' ');
const final = words.map(word => {
    const lenHalf = Math.ceil(word.length / 2);
    const sHalf = word.slice(-lenHalf);
    const fHalf = word.slice(0, -lenHalf);
    return sHalf + fHalf;
});

const result = final.join(' ');

console.log(result);

// import fs from 'fs/promises';

// const input = process.argv[2];

// if (!input) {
//     console.error('err');
//     process.exit(1);
// }

// const words = input.split(' ');
// const final = words.map(word => {
//     const lenHalf = Math.ceil(word.length / 2);
//     const sHalf = word.slice(-lenHalf);
//     const fHalf = word.slice(0, -lenHalf);
//     return sHalf + fHalf;
// });

// const result = final.join(' ');

// console.log(result);
