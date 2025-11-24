const http = require('http');

// Lendo as variáveis de ambiente injetadas pelo Docker Compose
const DB_HOST = process.env.DB_URL || 'http://localhost:4000';
const CACHE_HOST = process.env.CACHE_URL || 'http://localhost:5000';
const PORT = 3000;

async function handler(req, res) {
    console.log("--- Nova Requisição ---");
    let respostaFinal = {};

    // 1. Tenta pegar do Cache
    try {
        console.log(`Tentando conectar no Cache em: ${CACHE_HOST}`);
        const cacheRes = await fetch(CACHE_HOST);
        if (cacheRes.ok) {
            respostaFinal.fonte = "CACHE (Rápido)";
            respostaFinal.dados = await cacheRes.json();
        } else {
            throw new Error("Cache Miss");
        }
    } catch (e) {
        console.log("Cache falhou ou vazio, buscando no Banco...");
        
        // 2. Se falhar, pega do Banco
        try {
            console.log(`Buscando no Banco em: ${DB_HOST}`);
            const dbRes = await fetch(DB_HOST);
            respostaFinal.fonte = "BANCO DE DADOS (Lento)";
            respostaFinal.dados = await dbRes.json();
        } catch (dbError) {
            respostaFinal.erro = "Sistema indisponível";
        }
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(respostaFinal, null, 2));
}

http.createServer(handler).listen(PORT, () => {
    console.log(`[WEB] App orquestrador rodando na porta ${PORT}`);
});