const http = require('http');
const fs = require('fs');

const userData = {
    heading: "Program 3",
    name: "gagan",
    age: 20,
    email: "gaganpasrija@gmail.com",
    isAdmin: false,
    hobbbies: ["reading", "traveling", "coding"]
};

function htmlPage(content) {
    return `
    <html>
        <head><title>Program 4</title></head>
        <body>
            <h1 style="text-align:center;"}>Program 4</h1>]
            ${content}
        </body>
    </html>
    `;
}
const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/data') {
        const jsonString = JSON.stringify(userData, null, 2);
        fs.writeFile('data.json', jsonString, (err) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/html' });
                res.end(htmlPage('<p> Error: Failed to write file</p>'));
            }
            else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(htmlPage(`<pre>${jsonString}</pre>`));
            }
        });
    }
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end(htmlPage('<p> Error 404: Page not found</p>'));
    }
});

const PORT = 4536;
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}/data`);
})