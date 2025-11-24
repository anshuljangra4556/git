const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Node Server</title>
    <style>
        body{background-color : rgb(219, 198, 201);}
    div{  
        border-radius: 50px;
        border:2px solid black; 
        width: 1000px;
        background-color: rgb(133, 104, 160);
        margin-left: 20px;
    }
    
    </style>
</head>
<body >
    <h1 style="color:Teal;"><center>Program No: 1</center></h1>
    <div ><h2><b><center>Hello World</center></b></h2></div>
</body>
</html>
        `);
});

server.listen(4005, () => {
    console.log(`Server is running at http://localhost:4005`);
});