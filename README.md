# Clínica Ágil — Sistema de Agendamento de Consultas

Aplicação fullstack para gestão de pacientes e agendamento de consultas médicas em uma clínica.
Projeto 1 da disciplina Programação Web (UEPB, 2026.2).

- **Aplicação:** *(adicione aqui o link da Vercel após o deploy)*
- **API:** *(adicione aqui o link do Render após o deploy)*
- **Vídeo de apresentação:** *(adicione aqui o link do vídeo)*

> A API está no plano grátis do Render: o primeiro acesso pode levar cerca de
> um minuto, e os dados voltam aos de exemplo a cada reinício do serviço.

## Tecnologias

- Backend: Node.js 22, Express 5, SQLite (`node:sqlite`, SQL puro)
- Frontend: HTML, CSS, Bootstrap 5, JavaScript puro (ES Modules, `fetch`)

## Como rodar localmente

Pré-requisito: Node.js 22 ou superior.

```bash
# 1. API
cd backend
npm install
cp .env.example .env
npm run dev                      # http://localhost:3000

# 2. Frontend (em outro terminal)
cd frontend
npx http-server -p 5500 -c-1     # http://localhost:5500
```

## Rotas da API

| Método | Rota | O que faz | Respostas |
|---|---|---|---|
| GET | `/` | Health check e lista de rotas | 200 |
| GET | `/pacientes` | Lista os pacientes | 200 |
| POST | `/pacientes` | Cadastra um paciente | 201, 400, 409 |
| GET | `/pacientes/:id` | Busca um paciente por ID | 200, 404 |
| PUT | `/pacientes/:id` | Atualiza dados de um paciente | 200, 400, 404, 409 |
| DELETE | `/pacientes/:id` | Remove um paciente | 204, 404, 409 |
| GET | `/consultas` | Lista as consultas (aceita `?pacienteId=`) | 200 |
| POST | `/consultas` | Agenda uma consulta | 201, 400, 422 |
| GET | `/consultas/:id` | Busca uma consulta por ID | 200, 404 |
| PUT | `/consultas/:id` | Atualiza uma consulta | 200, 400, 404, 422 |
| DELETE | `/consultas/:id` | Remove uma consulta | 204, 404 |

Erros seguem o formato `{ "erro": "mensagem" }`.

## Regras de negócio

- **Pacientes:** `nome` e `email` são obrigatórios (`400`) e o e-mail deve ter formato válido (`400`).
- **E-mail único:** não é permitido cadastrar ou alterar um paciente para um e-mail já em uso (`409`).
- **Integridade na remoção:** um paciente que possui consultas agendadas não pode ser removido; é preciso remover as consultas primeiro (`409`, reforçado por `FOREIGN KEY` no SQLite).
- **Consultas:** `pacienteId`, `especialidade` e `dataHora` são obrigatórios (`400`).
- **Dependência 1:N:** o `pacienteId` informado na consulta precisa existir (`422`).
- **Status permitidos:** `status` deve ser `agendada`, `confirmada`, `cancelada` ou `realizada` (`400`, reforçado por `CHECK` no SQLite).

## Estrutura

```
backend/
  src/
    routes/        mapeia URL → controller
    controllers/   lê a requisição, chama o service, responde
    services/      regras de negócio
    models/        acesso ao banco (SQL)
    middleware/    logger e tratamento de erros
    db.js          conexão, schema e dados de exemplo do SQLite
frontend/
  js/
    api.js         camada HTTP (fetch)
    config.js      endereço da API
    services/      regras da tela
    state/         estado da aplicação
    ui/            desenho da tela
MODELAGEM.md       modelagem de classes (S2)
s1/ … s4/          exercícios das semanas
```

## Autor

Rafael Soares Felix · Ciência da Computação · UEPB
