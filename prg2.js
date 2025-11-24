const http = require('http');
const server = http.createServer((req, res) => {
    const path = req.url;
    res.setHeader('Content-Type', 'text/plain');
    if (path === '/' || path === '/home') {
        res.statusCode = 200;
        res.end('Welcome to Home Page!');
    } else if (path === '/about') {
        res.statusCode = 200;
        res.end('This is the About Page.');
    } else if (path === '/contact') {
        res.statusCode = 200;
        res.end('Contact us at contact@gmail.com.');
    } else {
        res.statusCode = 404;
        res.end('404 Not Found');
    }
});
const PORT = 4565;
server.listen(4565, () => {
    console.log(`Server is running at http://localhost:${PORT}/`);
});