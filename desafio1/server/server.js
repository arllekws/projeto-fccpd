const http = require('http');

// Configurações
const PORT = 8080;
const HOST = '0.0.0.0'; // Importante: 0.0.0.0 permite acesso externo ao container

const requestListener = function (req, res) {
    // Loga no terminal do container (aparecerá no docker-compose logs)
    const data = new Date().toISOString();
    console.log(`[${data}] Recebi uma requisição de: ${req.socket.remoteAddress}`);

    // Resposta para o cliente
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: "Olá! Eu sou o Servidor Node.js", status: "online" }));
};

const server = http.createServer(requestListener);

server.listen(PORT, HOST, () => {
    console.log(`Servidor rodando em http://${HOST}:${PORT}`);
});