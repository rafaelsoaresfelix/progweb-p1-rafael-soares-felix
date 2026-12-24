import { DatabaseSync } from 'node:sqlite';

// O banco inteiro é um arquivo. Se não existir, o SQLite cria.
const arquivo = process.env.DB_FILE ?? 'banco.db';
export const db = new DatabaseSync(arquivo);

// No SQLite a checagem de chave estrangeira vem desligada.
// Tem de ligar a cada conexão.
db.exec('PRAGMA foreign_keys = ON;');

// O schema. IF NOT EXISTS: este arquivo roda toda vez que o servidor sobe.
db.exec(`
  CREATE TABLE IF NOT EXISTS pacientes (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    nome      TEXT NOT NULL,
    email     TEXT NOT NULL UNIQUE COLLATE NOCASE,
    telefone  TEXT,
    criado_em TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS consultas (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    paciente_id   INTEGER NOT NULL REFERENCES pacientes(id),
    especialidade TEXT NOT NULL,
    data_hora     TEXT NOT NULL,
    status        TEXT NOT NULL DEFAULT 'agendada'
                  CHECK (status IN ('agendada', 'confirmada', 'cancelada', 'realizada')),
    criada_em     TEXT NOT NULL
  );
`);

// Dados de exemplo: só entram se o banco estiver vazio.
// No Render grátis o arquivo some a cada reinício; assim a demo nunca abre vazia.
const { total } = db.prepare('SELECT COUNT(*) AS total FROM pacientes').get();
if (total === 0) {
  const agora = new Date().toISOString();
  const inserirPaciente = db.prepare(
    'INSERT INTO pacientes (nome, email, telefone, criado_em) VALUES (?, ?, ?, ?)',
  );
  const inserirConsulta = db.prepare(
    'INSERT INTO consultas (paciente_id, especialidade, data_hora, status, criada_em) VALUES (?, ?, ?, ?, ?)',
  );

  const p1 = inserirPaciente.run('Ana Silva', 'ana.silva@exemplo.com', '83999990001', agora);
  const p2 = inserirPaciente.run('Bruno Costa', 'bruno.costa@exemplo.com', '83999990002', agora);
  const p3 = inserirPaciente.run('Clara Oliveira', 'clara.oliveira@exemplo.com', '83999990003', agora);

  inserirConsulta.run(p1.lastInsertRowid, 'Cardiologia', '2026-12-01T14:00:00Z', 'agendada', agora);
  inserirConsulta.run(p2.lastInsertRowid, 'Dermatologia', '2026-12-02T10:30:00Z', 'confirmada', agora);
  inserirConsulta.run(p3.lastInsertRowid, 'Ortopedia', '2026-12-03T16:00:00Z', 'agendada', agora);
}
