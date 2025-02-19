import http from 'http';
import { readFile } from 'fs/promises';
import { join } from 'path';

const host = 'localhost';
const post = 5000;
const gst = 'guests';

const server = http.createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json');

    const guestname = req.url.slice(1);
    const guestFile = join(gst, `${guestname}.json`);

    readFile(guestFile, 'utf8')
        .then((data) => {
            res.writeHead(200);
            res.end(data);
        })
        .catch(() => {
            res.writeHead(500);
            res.end();
        });
});

server.listen(post, host, () => {
    console.log(`Server http://${host}:${post}`);
});
