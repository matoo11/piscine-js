import http from 'http';
import { readFile } from 'fs/promises';
import { join } from 'path';

const host = 'localhost';
const port = 5000;
const guestsDir = 'guests';

const server = http.createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json');

    const guestname = req.url.slice(1);
    const guestFile = join(guestsDir, `${guestname}.json`);

    try {
        const data = await readFile(guestFile, 'utf8');
        res.writeHead(200);
        res.end(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            res.writeHead(404);
            res.end(JSON.stringify({ error: 'guest not found' }));
        } else {
            res.writeHead(500);
            res.end(JSON.stringify({ error: 'server failed' }));
        }
    }
});

server.listen(port, host, () => {
    console.log(`Server running at http://${host}:${port}`);
});
