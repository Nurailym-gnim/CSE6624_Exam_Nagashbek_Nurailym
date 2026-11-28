const http = require('http');

const server = http.createServer((req, res) => {
    console.log(req.method, req.url); // log every request
    if (req.url === '/'){
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end(`Hello! You requested: ${req.url}`); // dynamic body
    }
    else{
        res.writeHead(404, { 'Content-Type': 'text/plain'});
        res.end('Not Found');
    }
});

server.listen(3000, () => console.log('Listening on :3000'));