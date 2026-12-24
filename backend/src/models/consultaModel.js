import { db } from '../db.js';

// No banco: snake_case. No JSON da API: camelCase.
// O AS traduz aqui, na única camada que conhece o banco.
const COLUNAS = `id, paciente_id AS pacienteId, especialidade,
  data_hora AS dataHora, status, criada_em AS criadaEm`;

export const consultaModel = {
  listar() {
    return db.prepare(`SELECT ${COLUNAS} FROM consultas ORDER BY id`).all();
  },

  listarPorPaciente(pacienteId) {
    return db
      .prepare(`SELECT ${COLUNAS} FROM consultas WHERE paciente_id = ? ORDER BY id`)
      .all(pacienteId);
  },

  buscarPorId(id) {
    return db
      .prepare(`SELECT ${COLUNAS} FROM consultas WHERE id = ?`)
      .get(id) ?? null;
  },

  inserir({ pacienteId, especialidade, dataHora, status }) {
    const r = db
      .prepare(`INSERT INTO consultas (paciente_id, especialidade, data_hora, status, criada_em)
                VALUES (?, ?, ?, ?, ?)`)
      .run(
        Number(pacienteId),
        especialidade,
        dataHora,
        status ?? 'agendada',
        new Date().toISOString(),
      );
    return this.buscarPorId(r.lastInsertRowid);
  },

  atualizar(id, dados) {
    const atual = this.buscarPorId(id);
    if (!atual) return null;
    const novo = { ...atual, ...dados };
    db.prepare(`UPDATE consultas
                SET paciente_id = ?, especialidade = ?, data_hora = ?, status = ?
                WHERE id = ?`)
      .run(
        Number(novo.pacienteId),
        novo.especialidade,
        novo.dataHora,
        novo.status,
        id,
      );
    return this.buscarPorId(id);
  },

  remover(id) {
    const r = db.prepare('DELETE FROM consultas WHERE id = ?').run(id);
    return r.changes > 0;
  },
};
