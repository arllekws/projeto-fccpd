# Desafio 4: Comunicação entre Microsserviços Independentes

Este projeto demonstra a implementação de dois serviços distintos que operam em containers separados e trocam informações via protocolo HTTP, simulando uma arquitetura distribuída.

## 🏛️ Arquitetura

O sistema é composto por dois microsserviços:

1.  **Users Service (Produtor):**
    * Responsabilidade: Manter e fornecer a base de dados de funcionários.
    * Endpoint: Retorna um JSON na porta interna 8001.
    * Isolamento: Não é acessível diretamente pelo mundo externo (apenas `expose` no Docker).

2.  **Portal App (Consumidor):**
    * Responsabilidade: Interface com o cliente e formatação de dados.
    * Fluxo: Recebe requisição -> Faz chamada HTTP GET ao Users Service -> Formata os dados -> Responde ao cliente.
    * Acesso: Mapeado para a porta 8080 do host.

## 🔌 Comunicação e Rede

A comunicação não utiliza endereços IP fixos. Utilizei o DNS interno do Docker Bridge.
* O serviço `portal` chama `http://svc-users:8001`.
* O nome `svc-users` é resolvido automaticamente pelo Docker para o IP do container vizinho.

## 🚀 Como Executar

1.  Suba o ambiente:
    ```bash
    docker-compose up --build
    ```

2.  Acesse o Portal (Consumidor):
    Abra `http://localhost:8080` no navegador.

3.  Resultado esperado:
    O navegador exibirá a lista processada ("Usuário X ativo desde..."), provando que o Microsserviço B conseguiu conversar com o Microsserviço A.