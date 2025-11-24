const http = require('http');

const usuarios = [
    { id: 1, nome: "Ana Pereira", email: "ana@email.com" },
    { id: 2, nome: "Bruno Souza", email: "bruno@email.com" }
];

const server = http.createServer((req, res) => {
    console.log(`[USERS] Recebi requisição na rota ${req.url}`);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(usuarios));
});

server.listen(3001, () => console.log('[USERS] Rodando na porta 3001'));