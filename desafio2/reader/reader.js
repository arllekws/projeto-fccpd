const fs = require('fs');
const path = require('path');

const DB_FILE = '/dados/banco-de-dados.json';

console.log("[READER] Iniciando monitoramento do volume...");

setInterval(() => {
    if (fs.existsSync(DB_FILE)) {
        const data = fs.readFileSync(DB_FILE, 'utf8');
        const json = JSON.parse(data);
        console.log(`[READER] Li ${json.length} registros do arquivo compartilhado.`);
        // Mostra o último registro
        if(json.length > 0) {
            console.log("Último registro:", json[json.length - 1]);
        }
    } else {
        console.log("[READER] O arquivo ainda não existe...");
    }
    console.log("---");
}, 5000);