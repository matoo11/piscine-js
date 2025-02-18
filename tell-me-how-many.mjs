import { readdir } from 'fs/promises';
import { resolve } from 'path';

async function entries(path) {
    const entries = await readdir(path);
    console.log(entries.length);
}
let path;
if (process.argv[2]) {
    path = resolve(process.argv[2]);
} else {
    path = process.cwd();
}
entries(path);
