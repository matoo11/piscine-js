import http from 'http';
import { writeFile } from 'fs/promises';
import { join } from 'path';

const port = 5000;
const gst = 'guests';

const server = http.createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json');

    if (req.method !== 'POST') {
        res.writeHead(405);
        return res.end(JSON.stringify({ error: 'method not allowed' }));
    }

    const guestName = req.url.slice(1);
    const guestFile = join(gst, `${guestName}.json`);
    const reqdata = [];
    for await (const dta of req) {
        reqdata.push(dta);
    }
    const body = Buffer.concat(reqdata).toString();
    if (!body) {
        res.writeHead(400);
        return res.end(JSON.stringify({ error: 'no data' }));
    }
    try {
        await writeFile(guestFile, body);
        res.writeHead(201);
        res.end(body);
    } catch (error) {
        console.error('Failed to write file:', error);
        res.writeHead(500);
        res.end(JSON.stringify({ error: 'server failed' }));
    }
});

server.listen(port, () => {
    console.log(`Server ${port}`);
});
