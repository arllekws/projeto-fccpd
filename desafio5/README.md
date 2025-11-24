# Desafio 5: Arquitetura de Microsserviços com API Gateway Centralizado

Este projeto implementa o padrão arquitetural **API Gateway**, onde um único serviço atua como ponto de entrada para múltiplos microsserviços ocultos, simplificando o acesso para o cliente e aumentando a segurança da infraestrutura.

## 🏛️ Arquitetura da Solução

O sistema é composto por 3 containers Docker orquestrados:

1.  **API Gateway (Porta 3000):**
    * Atua como "Reverse Proxy".
    * Recebe todas as requisições externas.
    * Roteia `/users` para o serviço de Usuários.
    * Roteia `/orders` para o serviço de Pedidos.
    * Agrega metadados à resposta para confirmar que a requisição passou por ele.

2.  **Service Users (Porta Interna 3001):**
    * Microsserviço isolado que fornece a base de usuários.
    * **Segurança:** Não possui porta mapeada para o host (acessível apenas pelo Gateway).

3.  **Service Orders (Porta Interna 3002):**
    * Microsserviço isolado que fornece a lista de pedidos de venda.
    * **Segurança:** Acessível apenas internamente na rede Docker.

## 🛠️ Stack Tecnológica
* **Node.js (Native Modules):** Implementação de roteamento e proxy HTTP utilizando apenas módulos nativos (`http` e `fetch`), garantindo performance e leveza nas imagens Docker.
* **Docker Compose:** Gerenciamento de rede e dependências.

## 🚀 Como Testar

1.  Inicialize a arquitetura:
    ```bash
    docker-compose up --build
    ```

2.  Teste os endpoints no navegador ou Postman:

    * **Listar Usuários:** `http://localhost:3000/users`
        * O Gateway buscará os dados no container `svc-users`.
    * **Listar Pedidos:** `http://localhost:3000/orders`
        * O Gateway buscará os dados no container `svc-orders`.

3.  Observe os logs no terminal para ver o Gateway fazendo o roteamento e os serviços respondendo.