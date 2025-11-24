const fs = require("fs");
const file = fs.readFileSync("home.html");
const datafile = file.toString();


const file1 = fs.readFileSync("about.html");
const datafile1 = file1.toString();
const port = 3000;

const http = require("http");
const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.end(datafile);
    } else if (req.url === "/about") {
        res.end(datafile1);
    } else {
        console.log("page not found");
    }

});
server.listen(port, (req, res) => {
    console.log(`http://localhost:${port}`)
})