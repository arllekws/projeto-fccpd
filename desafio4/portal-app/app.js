const http = require('http');

// URL do serviço vizinho (via Variável de Ambiente ou padrão)
const USER_API_URL = process.env.API_URL || 'http://localhost:8001';

const server = http.createServer(async (req, res) => {
    console.log("[PORTAL] Processando relatório de usuários...");

    try {
        // 1. Comunicação HTTP com o Microsserviço A
        const response = await fetch(USER_API_URL);
        
        if (!response.ok) throw new Error("Falha ao buscar usuários");
        
        const listaUsuarios = await response.json();

        // 2. Processamento dos dados (Lógica de Negócio)
        const relatorio = listaUsuarios.map(u => {
            return `[FUNCIONÁRIO] ${u.nome} atua como ${u.cargo} e está ativo desde ${u.admissao}.`;
        }).join('\n');

        // 3. Resposta Final
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.write("=== PORTAL DE COLABORADORES ===\n\n");
        res.end(relatorio);

    } catch (error) {
        console.error("Erro de comunicação:", error.message);
        res.writeHead(500);
        res.end("Erro interno: Não foi possível contatar o serviço de usuários.");
    }
});

const PORT = 8002;
server.listen(PORT, () => {
    console.log(`[PORTAL] Rodando na porta ${PORT} e consumindo ${USER_API_URL}`);
});