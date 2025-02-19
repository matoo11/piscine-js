import { readdir, readFile, writeFile } from "fs/promises";
import { join } from "path";

const file = '.json';
const ans = 'yes';

async function createVipList() {
    const path = process.argv[2] ?? '.';
    const files = await readdir(path);
    const vip = [];

    for (const file of files) {
        if (file.endsWith(file)) {
            const data = JSON.parse(await readFile(join(path, file), 'utf8'));
            if (data.answer.toLowerCase() === ans) {
                const name = file.split('.')[0].split('_').reverse().join(' ');
                vip.push(name);
            }
        }
    }

    vip.sort();
    const final = vip.map((guest, i) => `${i + 1}. ${guest}`).join('\n');

    await writeFile('vip.txt', final);
    console.log('DONE');
}

createVipList();
