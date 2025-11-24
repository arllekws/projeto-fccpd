const http = require('http');

// Configuração das rotas para os serviços internos
// O Docker resolve 'svc-users' e 'svc-orders' para seus IPs internos
const ROUTES = {
    '/users': process.env.USERS_URL || 'http://svc-users:3001',
    '/orders': process.env.ORDERS_URL || 'http://svc-orders:3002'
};

const server = http.createServer(async (req, res) => {
    console.log(`[GATEWAY] Nova requisição recebida: ${req.url}`);

    // Identifica qual serviço chamar baseando-se na URL
    const targetUrl = ROUTES[req.url];

    if (targetUrl) {
        try {
            console.log(`[GATEWAY] Redirecionando para: ${targetUrl}`);
            
            // Faz a chamada interna ao microsserviço
            const serviceResponse = await fetch(targetUrl);
            const data = await serviceResponse.json();

            // Retorna a resposta ao cliente original
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                fonte: "API Gateway",
                endpoint: req.url,
                dados: data
            }));

        } catch (error) {
            console.error(`[GATEWAY] Erro ao conectar com serviço: ${error.message}`);
            res.writeHead(502); // Bad Gateway
            res.end(JSON.stringify({ erro: "Serviço indisponível temporariamente" }));
        }
    } else {
        // Rota não mapeada
        res.writeHead(404);
        res.end(JSON.stringify({ erro: "Endpoint não encontrado. Tente /users ou /orders" }));
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`[GATEWAY] Porteiro rodando em http://localhost:${PORT}`);
    console.log(`[GATEWAY] Rotas configuradas: ${Object.keys(ROUTES).join(', ')}`);
});