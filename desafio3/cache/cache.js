const http = require('http');

let memoriaCache = null; // Começa vazio

http.createServer((req, res) => {
    console.log(`[CACHE] Status atual: ${memoriaCache ? 'HIT' : 'MISS'}`);
    
    // Se tiver dados, retorna eles. Se não, retorna vazio.
    if (memoriaCache) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(memoriaCache);
    } else {
        // Simula salvamento (na próxima chamada terá dados)
        memoriaCache = JSON.stringify({ status: "cached", timestamp: Date.now() });
        res.writeHead(404); // Not Found (Miss)
        res.end();
    }
}).listen(5000, () => console.log('[CACHE] Rodando na porta 5000'));