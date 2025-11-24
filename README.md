# Desafios Docker - Arquitetura de Containers

**Aluno:** Arllesson Gomes da Silva
**Disciplina:** Fundamentos de Computação concorrente, paralela e distribuída
**Tecnologias:** Docker, Docker Compose, Node.js (Vanilla/Native)

---

## 📋 Visão Geral do Projeto

Este repositório contém a resolução de 5 desafios progressivos focados em orquestração de containers, redes, persistência de dados e arquitetura de microsserviços.

**Destaque Técnico:**
Todas as soluções foram desenvolvidas utilizando **Node.js puro (sem dependências externas)**.
* 🚫 Sem `node_modules` pesados.
* 🚫 Sem `package.json`.
* ✅ Imagens Docker extremamente leves (Alpine) e seguras.
* ✅ Uso de módulos nativos (`http`, `fs`, `fetch`).

---

## 📂 Índice dos Desafios

Cada desafio possui sua própria documentação detalhada e arquivos de configuração isolados.

| Pasta | Desafio | Conceitos Aplicados |
| :--- | :--- | :--- |
| [**Desafio 1**](./desafio1) | **Containers em Rede** | Criação de rede Bridge customizada, DNS interno do Docker, comunicação container-a-container. |
| [**Desafio 2**](./desafio2) | **Persistência de Dados** | Docker Volumes (Named Volumes), manipulação de arquivos em disco, prova de persistência após destruição do container. |
| [**Desafio 3**](./desafio3) | **Orquestração de Serviços** | Docker Compose, Variáveis de Ambiente (`process.env`), dependência de serviços (`depends_on`), Arquitetura Web + Cache + Banco. |
| [**Desafio 4**](./desafio4) | **Microsserviços HTTP** | Comunicação entre microsserviços distintos (Produtor/Consumidor), desacoplamento, APIs REST simples. |
| [**Desafio 5**](./desafio5) | **API Gateway** | Padrão API Gateway (Reverse Proxy), roteamento de requisições, ocultação de serviços internos (segurança), orquestração complexa. |

---

## 🚀 Instruções Globais de Execução

### Pré-requisitos
* **Docker** e **Docker Compose** instalados.

### Como Rodar qualquer desafio
A estrutura foi padronizada. Para executar qualquer um dos projetos, navegue até a pasta correspondente e utilize o Docker Compose:

```bash
# Exemplo para o Desafio 1
cd desafio1
docker-compose up --build
