// O endereço é o NOME DO SERVIÇO definido no docker-compose
const SERVER_URL = 'http://servidor-node:8080'; 

async function startLoop() {
    console.log("Iniciando cliente de requisições...");

    while (true) {
        try {
            console.log(`Tentando conectar em ${SERVER_URL}...`);
            
            // Faz a requisição
            const response = await fetch(SERVER_URL);
            
            if (response.ok) {
                const data = await response.json();
                console.log("Resposta do Servidor:", data);
            } else {
                console.error("Erro: Servidor retornou status", response.status);
            }

        } catch (error) {
            // Captura erro caso o servidor ainda não tenha subido
            console.error("Erro na conexão (o servidor pode estar indisponível):", error.cause || error.message);
        }

        console.log("---------------------------------------------------");
        
        // Espera 5 segundos (5000 ms) antes da próxima tentativa
        await new Promise(resolve => setTimeout(resolve, 5000));
    }
}

startLoop();