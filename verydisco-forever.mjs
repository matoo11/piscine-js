import fs from 'fs/promises';

const input = process.argv[2];

if (!input) {
    console.error('err');
    process.exit(1);
}

function makeVeryDisco(word) {
    const idx = Math.ceil(word.length / 2);
    return word.slice(idx) + word.slice(0, idx);
}

const results = input.split(' ').map(makeVeryDisco).join(' ');
await fs.writeFile('verydisco-forever.txt', results);