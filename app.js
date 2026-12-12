const http = require('http');
const port = 3000;
const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end(`
    <h1>Halo, Saya Sopan Nudin</h1>
    <p>Tugas Sesi 18 - DevOps</p>
    <p>Aplikasi sederhana Node.js berhasil jalan!</p>
    <p>Status: OK</p>
  `);
});
server.listen(port, () => {
  console.log(`Server jalan di http://localhost:${port}`);
});
