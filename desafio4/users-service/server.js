const http = require('http');

// Simulação de banco de dados
const usuarios = [
    { id: 1, nome: "Jorge Soares", cargo: "Professor", admissao: "2023-01-15" },
    { id: 2, nome: "Arllesson Gomes", cargo: "Tech Lead", admissao: "2022-05-20" },
    { id: 3, nome: "Diocleciano", cargo: "Chato", admissao: "2024-02-10" }
];

const server = http.createServer((req, res) => {
    console.log(`[API USERS] Recebi requisição de: ${req.socket.remoteAddress}`);
    
    // Retorna JSON puro
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(usuarios));
});

const PORT = 8001;
server.listen(PORT, () => {
    console.log(`[API USERS] Rodando na porta ${PORT}`);
});