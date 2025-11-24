const http = require('http');

const pedidos = [
    { id: 101, produto: "Notebook Dell", valor: 3500, usuario_id: 1 },
    { id: 102, produto: "Mouse Logitech", valor: 150, usuario_id: 1 },
    { id: 103, produto: "Monitor LG", valor: 1200, usuario_id: 2 }
];

const server = http.createServer((req, res) => {
    console.log(`[ORDERS] Recebi requisição na rota ${req.url}`);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(pedidos));
});

server.listen(3002, () => console.log('[ORDERS] Rodando na porta 3002'));