import https from 'https';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { readFileSync } from 'fs';

const port = 5000;
const gst = 'guests';
const BF = ['Caleb_Squires', 'Tyrique_Dalton', 'Rahima_Young'];
const password = process.env.PASSWORD || 'abracadabra';

mkdir(gst, { recursive: true }).catch(console.error);
const count = new Map();
const limit = 100;
const size = 15 * 60 * 1000;

const logError = (err) => {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] ${err.stack}`);
};

const options = {
    key: readFileSync('key.pem'),
    cert: readFileSync('cert.pem'),
};

const server = https.createServer(options, async (req, res) => {
    const clientIP = req.socket.remoteAddress;

    if (!count.has(clientIP)) {
        count.set(clientIP, { count: 1, lastReset: Date.now() });
    } else {
        const currentTime = Date.now();
        const resetTime = currentTime - count.get(clientIP).lastReset;

        if (resetTime > size) {
            count.set(clientIP, { count: 1, lastReset: currentTime });
        } else if (count.get(clientIP).count >= limit) {
            res.writeHead(429);
            return res.end(JSON.stringify({ error: 'Too many requests' }));
        } else {
            count.get(clientIP).count++;
        }
    }

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Content-Type', 'application/json');

    if (req.method !== 'POST') {
        res.writeHead(405);
        return res.end(JSON.stringify({ error: 'Method not allowed' }));
    }

    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Basic ')) {
        res.writeHead(401);
        return res.end(JSON.stringify({ error: 'No credentials found' }));
    }

    const [username, pwd] = Buffer.from(authHeader.slice(6), 'base64').toString().split(':');
    if (!BF.includes(username) || pwd !== password) {
        res.writeHead(401);
        return res.end(JSON.stringify({ error: 'Authorization Required' }));
    }

    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
        if (!body) {
            res.writeHead(400);
            return res.end(JSON.stringify({ error: 'No data provided' }));
        }

        const guestName = req.url.slice(1);
        if (!guestName || !/^[a-zA-Z0-9_-]+$/.test(guestName)) {
            res.writeHead(400);
            return res.end(JSON.stringify({ error: 'Invalid guest name' }));
        }

        let parsedBody;
        try {
            parsedBody = JSON.parse(body);
        } catch (err) {
            res.writeHead(400);
            return res.end(JSON.stringify({ error: 'Invalid JSON data' }));
        }

        try {
            const guestFile = join(gst, `${guestName}.json`);
            await writeFile(guestFile, JSON.stringify(parsedBody));
            res.writeHead(200);
            res.end(JSON.stringify(parsedBody));
        } catch (err) {
            logError(err);
            res.writeHead(500);
            res.end(JSON.stringify({ error: 'Server failed' }));
        }
    });
});

server.listen(port, () => {
    console.log(`https://localhost:${port}`);
});