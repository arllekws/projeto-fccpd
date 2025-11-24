const http = require('http');

const dados = [
    { id: 1, nome: "Ana Silva", role: "Admin" },
    { id: 2, nome: "Carlos Souza", role: "User" },
    { id: 3, nome: "Beatriz Melo", role: "Dev" }
];

http.createServer((req, res) => {
    console.log(`[DB] Recebi solicitação de: ${req.socket.remoteAddress}`);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(dados));
}).listen(4000, () => console.log('[DB] Rodando na porta 4000'));