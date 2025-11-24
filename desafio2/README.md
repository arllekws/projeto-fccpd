# Desafio 2: Persistência de Dados com Docker Volumes

Este projeto demonstra como persistir dados gerados por containers, garantindo que informações críticas não sejam perdidas mesmo quando os containers são removidos ou recriados.

## 🛠️ Arquitetura da Solução

Para simular um cenário real de persistência sem a complexidade de um SGBD externo, criei um sistema de logs compartilhado via JSON:

* **Container Writer:** Simula uma aplicação ativa. A cada 5 segundos, gera um novo registro (com ID incremental e Timestamp) e salva no arquivo `/dados/banco-de-dados.json`.
* **Container Reader:** Simula um serviço de monitoramento ou backup. Ele lê periodicamente o mesmo arquivo JSON para verificar os novos dados.
* **Volume Docker (`volume-persistente`):** É o componente chave. Ele mapeia a pasta interna `/dados` de ambos os containers para uma área gerenciada pelo Docker no host.

## 🧪 Decisões Técnicas

1.  **Uso de Node.js (Módulo `fs`):** Optei por manipular arquivos diretamente (Flat File Database) para demonstrar claramente que o *arquivo* persiste no disco, independente do processo que o criou.
2.  **Docker Named Volumes:** Diferente de *bind mounts* (que dependem de caminhos específicos do OS), usei Volumes Nomeados (`docker volume create`) por serem a recomendação oficial do Docker para persistência de dados em produção, pois são gerenciados inteiramente pela Docker Engine.

## 🚀 Como Validar a Persistência (Teste de Destruição)

Siga este roteiro para comprovar o funcionamento:

1.  **Primeira Execução:**
    Inicie os containers em modo "detached":
    ```bash
    docker-compose up -d
    ```
    *Aguarde alguns segundos para que alguns registros sejam criados.*

2.  **Simulação de Falha/Remoção:**
    Destrua os containers completamente (isso removeria qualquer dado não persistido):
    ```bash
    docker-compose down
    ```

3.  **Prova de Persistência:**
    Suba a aplicação novamente e observe os logs:
    ```bash
    docker-compose up
    ```

    **Resultado Esperado:**
    O `writer` NÃO começará do ID #1. Ele continuará a contagem de onde parou (ex: #10, #11...), provando que o arquivo `banco-de-dados.json` foi preservado no volume.

    ```text
    reader-1 | [READER] Li 10 registros do arquivo compartilhado.
    writer-1 | [WRITER] Registro #11 salvo no volume.
    ```