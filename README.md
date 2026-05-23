<div align="center">

<br />

<img src="./docs/logo.png" alt="Clarity Logo" width="180" />

<br />
<br />

# Clarity Code Wiki

**A documentação que se escreve sozinha.**

*Uma nova perspectiva sobre engenharia de software para a era da Inteligência Artificial.*

<br />

[![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Django](https://img.shields.io/badge/Django_5-092E20?style=for-the-badge&logo=django&logoColor=white)](https://www.djangoproject.com/)
[![Celery](https://img.shields.io/badge/Celery-37814A?style=for-the-badge&logo=celery&logoColor=white)](https://docs.celeryq.dev/)
[![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

<br />

[![Stars](https://img.shields.io/github/stars/seu-usuario/clarity-code-wiki?style=social)](https://github.com/seu-usuario/clarity-code-wiki/stargazers)
[![Issues](https://img.shields.io/github/issues/seu-usuario/clarity-code-wiki)](https://github.com/seu-usuario/clarity-code-wiki/issues)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/seu-usuario/clarity-code-wiki/pulls)

<br />

---

<img src="./docs/demo.gif" alt="Clarity — Demonstração" width="100%" />

---

</div>

<br />

## Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Arquitetura do Sistema](#-arquitetura-do-sistema)
- [Stack Tecnológica](#-stack-tecnológica)
- [Estrutura do Repositório](#-estrutura-do-repositório)
- [Instalação e Execução](#-instalação-e-execução)
- [Referência da API](#-referência-da-api)
- [Variáveis de Ambiente](#-variáveis-de-ambiente)
- [Roteiro](#-roteiro)
- [Contribuindo](#-contribuindo)
- [Licença](#-licença)

<br />

---

## Sobre o Projeto

O **Clarity** é uma ferramenta open-source projetada para eliminar a documentação técnica escrita manualmente. Ele age como um agente autônomo no seu ciclo de desenvolvimento: conecte o repositório e a inteligência artificial — alimentada pela [OpenRouter](https://openrouter.ai) — analisa, compreende e gera uma Wiki completa com referências de API, visões gerais de arquitetura e exemplos de uso.

A interface foi construída com foco em experiência premium — dark mode nativo, tipografia refinada e performance de primeira classe. O backend processa tudo de forma assíncrona para que a interface nunca trave, independente do tamanho do repositório.

> **Clarity é 100% open-source e gratuito.** Auto-hospede em qualquer VPS em menos de cinco minutos.

<br />

---

## Funcionalidades

<table>
  <tr>
    <td width="50%">
      <h3>🧠 &nbsp;IA Agnóstica de Modelo</h3>
      <p>Integração direta com a <strong>OpenRouter</strong>. Escolha o motor que preferir — OpenAI GPT-4o, Claude 3.5, Llama 3, Qwen 120B — sem trocar uma linha de código.</p>
    </td>
    <td width="50%">
      <h3>⚡ &nbsp;Processamento 100% Assíncrono</h3>
      <p>Tarefas pesadas rodam em <strong>workers Celery</strong> isolados. A interface retorna imediatamente com um ID de task e faz polling até a documentação estar pronta.</p>
    </td>
  </tr>
  <tr>
    <td>
      <h3>💬 &nbsp;Chat com o Código</h3>
      <p>Converse com a sua base de código em linguagem natural. <em>"Como o gateway de pagamento foi implementado?"</em> — respostas precisas com contexto de arquitetura.</p>
    </td>
    <td>
      <h3>🔄 &nbsp;Sincronização Contínua</h3>
      <p>Integração com webhooks de CI/CD. A cada Pull Request aceito, os workers analisam o diff e atualizam apenas as definições impactadas.</p>
    </td>
  </tr>
  <tr>
    <td>
      <h3>📐 &nbsp;Diagramas Automáticos</h3>
      <p>Lógica de backend pesada vira <strong>diagramas de arquitetura</strong> claros. Visualize fluxo de dados, dependências e padrões de design sem esforço manual.</p>
    </td>
    <td>
      <h3>🎨 &nbsp;Interface Premium</h3>
      <p>Frontend Next.js com <em>dark mode nativo</em>, design tokens Material You, syntax highlighting profissional e animações suaves.</p>
    </td>
  </tr>
</table>

<br />

---

## Arquitetura do Sistema

O Clarity utiliza uma arquitetura de monorepo conteinerizada. O processamento de IA ocorre de forma 100% assíncrona para garantir baixa latência na interface.

```mermaid
sequenceDiagram
    participant FE  as 💻 Next.js (Frontend)
    participant API as ⚙️  Django REST API
    participant DB  as 🐘 PostgreSQL
    participant RD  as 🔴 Redis (Broker)
    participant CW  as 👷 Celery Worker
    participant AI  as 🧠 OpenRouter (LLM)

    FE  ->> API : POST /api/v1/generate/ { repo_url, model_name }
    API ->> DB  : INSERT Documentation (status=PENDING)
    API ->> RD  : Enfileira task process_repository_docs
    API -->> FE : 202 Accepted { doc_id }

    loop Polling a cada 3 s
        FE  ->> API : GET /api/v1/docs/{id}/
        API -->> FE : { status, markdown_content }
    end

    RD  ->> CW  : Consome task
    CW  ->> DB  : UPDATE status=PROCESSING
    CW  ->> CW  : Extrai e processa código-fonte
    CW  ->> AI  : System prompt + código
    AI -->> CW  : Documentação em Markdown
    CW  ->> DB  : UPDATE markdown_content, status=COMPLETED
    API -->> FE : 200 OK { markdown_content }
```

<br />

---

## Stack Tecnológica

| Camada | Tecnologia | Versão |
|---|---|---|
| **Frontend** | Next.js + TypeScript | 15 / 5 |
| **Estilização** | Tailwind CSS + CSS Variables | 4 |
| **Backend API** | Python + Django + DRF | 3.11 / 5.0 / 3.15 |
| **Fila de Tarefas** | Celery | 5.4 |
| **Message Broker** | Redis | 7 |
| **Banco de Dados** | PostgreSQL | 15 |
| **Integração IA** | OpenRouter via `openai` SDK | — |
| **Infraestrutura** | Docker + Docker Compose | — |

<br />

---

## Estrutura do Repositório

```
clarity-code-wiki/
│
├── frontend/                        # Aplicação Next.js (TypeScript)
│   ├── src/
│   │   ├── app/                     # App Router (layout, pages, globals.css)
│   │   └── components/
│   │       └── sections/            # Hero, Navbar, Features, Chat...
│   ├── Dockerfile
│   └── package.json
│
├── backend/                         # API Django REST Framework
│   ├── clarity_api/
│   │   ├── settings.py              # Configuração central (env vars)
│   │   ├── celery.py                # Inicialização do Celery
│   │   └── urls.py                  # Roteamento raiz
│   ├── docs_engine/
│   │   ├── models.py                # Project + Documentation
│   │   ├── services.py              # Integração OpenRouter
│   │   ├── tasks.py                 # Task Celery assíncrona
│   │   ├── serializers.py           # Serializers DRF
│   │   ├── views.py                 # POST /generate · GET /docs/<id>
│   │   └── urls.py
│   ├── Dockerfile
│   └── requirements.txt
│
├── docker-compose.yml               # Orquestração completa (5 serviços)
├── .env.example                     # Template de variáveis de ambiente
└── README.md
```

<br />

---

## Instalação e Execução

### Pré-requisitos

- [Docker](https://docs.docker.com/get-docker/) `>= 24`
- [Docker Compose](https://docs.docker.com/compose/) `>= 2.20`
- Uma chave da [OpenRouter](https://openrouter.ai/keys) (gratuita para modelos open-source)

### 1 · Clone o repositório

```bash
git clone https://github.com/seu-usuario/clarity-code-wiki.git
cd clarity-code-wiki
```

### 2 · Configure as variáveis de ambiente

```bash
cp .env.example .env
```

Abra o `.env` e preencha os campos obrigatórios:

```dotenv
# Gere um secret forte:
# python -c "import secrets; print(secrets.token_urlsafe(50))"
DJANGO_SECRET_KEY=seu-secret-key-aqui

POSTGRES_PASSWORD=senha-forte-aqui

# Obtenha em: https://openrouter.ai/keys
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxx
```

### 3 · Suba os serviços

```bash
docker compose up --build
```

| Serviço | URL |
|---|---|
| Frontend (Next.js) | http://localhost:3000 |
| API (Django) | http://localhost:8000 |
| Admin Django | http://localhost:8000/admin |

### 4 · (Opcional) Crie um superusuário Django

```bash
docker compose exec api python manage.py createsuperuser
```

<br />

---

## Referência da API

### `POST /api/v1/generate/`

Enfileira uma tarefa de geração de documentação para um repositório.

**Request**

```json
{
  "repo_url": "https://github.com/renanzdev/clarity-code-wiki",
  "model_name": "openai/gpt-4o-mini"
}
```

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `repo_url` | `string` | ✅ | URL completa do repositório |
| `model_name` | `string` | ❌ | Modelo OpenRouter (padrão: `openai/gpt-4o-mini`) |

**Response — `202 Accepted`**

```json
{
  "doc_id": 42,
  "status": "PENDING"
}
```

---

### `GET /api/v1/docs/{id}/`

Retorna o estado atual e o conteúdo gerado de uma documentação. Use para polling.

**Response — `200 OK`**

```json
{
  "id": 42,
  "project_name": "Clarity Code Wiki",
  "repo_url": "https://github.com/renanzdev/clarity-code-wiki",
  "status": "COMPLETED",
  "model_used": "openai/gpt-4o-mini",
  "markdown_content": "## Overview\n\n...",
  "created_at": "2025-01-15T10:30:00Z",
  "updated_at": "2025-01-15T10:31:42Z"
}
```

**Ciclo de vida do campo `status`**

```
PENDING → PROCESSING → COMPLETED
                    ↘ FAILED
```

<br />

---

## Variáveis de Ambiente

Todas as variáveis ficam no arquivo `.env` na raiz do projeto. O `.env.example` contém o template completo.

| Variável | Obrigatório | Descrição |
|---|---|---|
| `DJANGO_SECRET_KEY` | ✅ | Chave secreta do Django |
| `DJANGO_DEBUG` | ❌ | `True` apenas em desenvolvimento (padrão: `False`) |
| `DJANGO_ALLOWED_HOSTS` | ✅ | Hosts permitidos (separados por espaço) |
| `POSTGRES_DB` | ✅ | Nome do banco de dados |
| `POSTGRES_USER` | ✅ | Usuário do PostgreSQL |
| `POSTGRES_PASSWORD` | ✅ | Senha do PostgreSQL |
| `CELERY_BROKER_URL` | ✅ | URL do broker Redis (ex: `redis://redis:6379/0`) |
| `OPENROUTER_API_KEY` | ✅ | Chave de API da OpenRouter |
| `CORS_ALLOWED_ORIGINS` | ✅ | Origens CORS permitidas (separadas por espaço) |
| `NEXT_PUBLIC_API_URL` | ✅ | URL da API acessível pelo browser |

<br />

---

## Roteiro

- [x] Landing page e estrutura base do frontend
- [x] Backend Django REST Framework + PostgreSQL
- [x] Integração OpenRouter com prompt de sistema rigoroso
- [x] Processamento assíncrono com Celery + Redis
- [x] Dockerização completa (monorepo, 5 serviços)
- [ ] Clonagem real de repositórios via GitHub API / `GitPython`
- [ ] Autenticação JWT (`djangorestframework-simplejwt`)
- [ ] Webhooks de CI/CD para sincronização automática
- [ ] Geração de diagramas Mermaid a partir do código
- [ ] Interface de chat interativo com histórico
- [ ] Suporte a repositórios privados (OAuth GitHub/GitLab)
- [ ] Painel de monitoramento de tasks (Flower)

<br />

---

## Contribuindo

Contribuições são muito bem-vindas! O Clarity é um projeto open-source e vive pela comunidade.

```bash
# 1. Faça um fork do projeto
# 2. Crie a sua branch
git checkout -b feature/minha-feature

# 3. Faça commit das suas alterações
git commit -m "feat: adiciona suporte a GitLab"

# 4. Envie para o seu fork
git push origin feature/minha-feature

# 5. Abra um Pull Request
```

Por favor, siga o padrão de commits [Conventional Commits](https://www.conventionalcommits.org/) e abra uma issue antes de iniciar trabalho em features grandes.

<br />

---

## Licença

Distribuído sob a licença **MIT**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.

<br />

---

<div align="center">

Feito com ♥ por **Renan Dev**

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/renanzdev)

</div>