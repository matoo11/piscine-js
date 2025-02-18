import { readdir } from "fs/promises";

let path;
if (process.argv[2]) {
    path = process.argv[2];
} else {
    path = '.';
}

const file = await readdir(path);
const guests = file
    .map(f => f.split('.')[0].split('_').reverse().join(' '));

guests.sort();

const count = guests
    .map((g, i) => `${i + 1}. ${g}`);

console.log(numberedGuests.join('\n'));
