const fs = require('fs');
const path = require('path');

// Caminho ONDE o volume será montado
const DATA_DIR = '/dados';
const DB_FILE = path.join(DATA_DIR, 'banco-de-dados.json');

// Garante que a pasta existe
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
}

// Função para ler o "banco" atual
function lerBanco() {
    if (!fs.existsSync(DB_FILE)) return [];
    const content = fs.readFileSync(DB_FILE, 'utf8');
    return content ? JSON.parse(content) : [];
}

// Loop de escrita
setInterval(() => {
    const db = lerBanco();
    
    const novoRegistro = {
        id: db.length + 1,
        timestamp: new Date().toISOString(),
        mensagem: "Container Writer escreveu aqui!"
    };

    db.push(novoRegistro);

    // Salva no volume
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
    
    console.log(`[WRITER] Registro #${novoRegistro.id} salvo no volume.`);

}, 5000); // Escreve a cada 5 segundos