// prg3.js
const http = require('http');
const fs = require('fs');
const path = require('path');

function serveHtml(res, filename) {
    fs.readFile(path.join(__dirname, filename), (err, content) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Internal Server Error');
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(content);
        }
    });
}

const server = http.createServer((req, res) => {
    if (req.url === '/' || req.url === '/home') {
        serveHtml(res, 'home.html');
    } else if (req.url === '/about') {
        serveHtml(res, 'about.html');
    } else if (req.url === '/address') {
        serveHtml(res, 'address.html');
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
    }
});

const PORT = 4382;
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});