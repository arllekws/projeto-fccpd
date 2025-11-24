# Desafio 3: Orquestração de Microsserviços com Docker Compose

Este projeto implementa uma arquitetura de 3 camadas simulando um ambiente de produção real com Frontend, Cache e Banco de Dados, orquestrados via Docker Compose.

## 🏗️ Arquitetura dos Serviços

1.  **Orquestrador Web (`minha-app`):** Recebe a requisição do usuário na porta 3000.
2.  **Serviço de Cache (`meu-cache`):** Simula um Redis. Armazena dados em memória para acesso rápido.
3.  **Serviço de Banco (`meu-banco`):** Simula um banco de dados SQL. Contém a "verdade" dos dados.

## ⚙️ Decisões Técnicas e Requisitos Atendidos

### 1. Variáveis de Ambiente (`environment`)
Para seguir as boas práticas de **12-Factor App**, nenhuma URL de conexão está "chumbada" (hardcoded) no código da aplicação.
* No `docker-compose.yml`, injetamos as variáveis `DB_URL` e `CACHE_URL`.
* O código lê `process.env.DB_URL`. Isso permite mudar a infraestrutura sem tocar no código.

### 2. Dependências (`depends_on`)
Utilizei a tag `depends_on` no serviço `minha-app` para garantir que o Docker inicie os containers de banco e cache antes de tentar subir a aplicação web, evitando erros de conexão na inicialização.

### 3. Isolamento de Rede
Apenas o serviço `minha-app` mapeia portas para o host (`3000:3000`). Os serviços de banco e cache usam apenas `expose`, ou seja, eles estão acessíveis apenas dentro da rede interna do Docker, protegendo-os de acessos externos diretos.

## 🚀 Como Executar

1.  Suba a stack:
    ```bash
    docker-compose up --build
    ```

2.  Acesse `http://localhost:3000` no navegador.
    * **Primeira requisição:** O sistema buscará no **Banco de Dados** (Cache Miss).
    * **Recarregue a página (F5):** O sistema buscará no **Cache** (Cache Hit), demonstrando a comunicação entre os 3 serviços.