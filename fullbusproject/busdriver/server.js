const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8001;
const HOSTNAME = 'localhost';

const server = http.createServer((req, res) => {
    let filePath = path.join(__dirname, req.url === '/' ? 'htmlfordriver.html' : req.url);
    
    const extname = String(path.extname(filePath)).toLowerCase();
    const mimeTypes = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'text/javascript',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml',
        '.wav': 'audio/wav',
        '.mp4': 'video/mp4'
    };

    const contentType = mimeTypes[extname] || 'application/octet-stream';

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - File Not Found</h1>', 'utf-8');
            } else {
                res.writeHead(500);
                res.end('Sorry, check with the site admin for error: ' + error.code + ' ..\n');
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, HOSTNAME, () => {
    console.log(`
╔════════════════════════════════════════╗
║  🚌 DRIVER PORTAL SERVER               ║
║  URL: http://${HOSTNAME}:${PORT}/      ║
║  Status: Running ✅                     ║
╚════════════════════════════════════════╝
    `);
});
