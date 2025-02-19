import { readFile, writeFile } from 'fs/promises';

async function cypherFile(inpFile, operation, outFile) {
    const content = await readFile(inpFile, 'utf8');
    let result;
    if (operation === 'encode') {
        result = Buffer.from(content).toString('base64');
        outFile = outFile || 'cypher.txt';
    } else if (operation === 'decode') {
        result = Buffer.from(content, 'base64').toString('utf8');
        outFile = outFile || 'clear.txt';
    } else {
        throw new Error('Invalid operation. Use "encode" or "decode".');
    }
    await writeFile(outFile, result);
    console.log(`File ${operation}d and saved as ${outFile}`);
}

const inpFile = process.argv[2];
const operation = process.argv[3];
const outFile = process.argv[4];

cypherFile(inpFile, operation, outFile);