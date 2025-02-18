const input = process.argv[2];

if (!input) {
    console.error('Please provide an argument.');
    process.exit(1);
}

export function makeVeryDisco(word) {
    const idx = Math.ceil(word.length / 2);
    return word.slice(idx) + word.slice(0, idx);
}

const results = input.split(' ').map(makeVeryDisco).join(' ');
console.log(results)
