# Desafio 1: Containers em Rede com Node.js

Este projeto demonstra a comunicação entre dois containers Docker isolados (um Cliente e um Servidor) utilizando uma **Network Bridge** customizada e resolução de DNS interno.

## 🛠️ Tecnologias Utilizadas
* **Node.js (Alpine):** Escolhido pela leveza e suporte nativo a `fetch` e `http`, eliminando a necessidade de instalar dependências externas (`node_modules`) ou `package.json`.
* **Docker Compose:** Para orquestração e criação automática da topologia de rede.

## ARCHITECTURE & DECISÕES TÉCNICAS

### 1. O Servidor (`/server`)
* Um script Node.js puro que escuta na porta `8080`.
* Utiliza o módulo nativo `http`.
* Responde com um JSON contendo status e mensagem.
* **Decisão:** Não usar frameworks como Express para manter a imagem minimalista e demonstrar conhecimento dos fundamentos do Node.js.

### 2. O Cliente (`/client`)
* Um script que executa um loop infinito.
* A cada 5 segundos, faz uma requisição HTTP GET para o servidor.
* **Service Discovery:** O cliente não usa IP fixo. Ele acessa o endereço `http://servidor-node:8080`. O Docker resolve automaticamente o nome `servidor-node` para o IP interno correto através do DNS da rede customizada.

### 3. A Rede
* Foi criada uma rede do tipo `bridge` chamada `rede-desafio`.
* Isso garante que os containers se comuniquem de forma isolada do host, mas visível entre si.

## 🚀 Instruções de Execução

Pré-requisitos: Docker e Docker Compose instalados.

1. Acesse a pasta do desafio:
   ```bash
   cd desafio1
   ```
2. Suba a aplicação (o parâmetro --build garante a recriação das imagens):
   ```bash
   docker-compose up --build
   ```