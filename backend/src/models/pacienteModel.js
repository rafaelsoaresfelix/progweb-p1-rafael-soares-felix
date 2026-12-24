import { db } from '../db.js';

// No banco: snake_case (criado_em). No JSON da API: camelCase (criadoEm).
const COLUNAS = `id, nome, email, telefone, criado_em AS criadoEm`;

// Mesmo contrato da S3 (listar, buscarPorId, existeEmail, inserir,
// atualizar, remover). Só o "como" mudou: o array virou tabela.
export const pacienteModel = {
  listar() {
    return db.prepare(`SELECT ${COLUNAS} FROM pacientes ORDER BY id`).all();
  },

  buscarPorId(id) {
    return db.prepare(`SELECT ${COLUNAS} FROM pacientes WHERE id = ?`).get(id) ?? null;
  },

  existeEmail(email) {
    const linha = db
      .prepare('SELECT 1 FROM pacientes WHERE LOWER(email) = LOWER(?)')
      .get(email);
    return linha !== undefined;
  },

  inserir({ nome, email, telefone }) {
    const r = db
      .prepare(`INSERT INTO pacientes (nome, email, telefone, criado_em)
                VALUES (?, ?, ?, ?)`)
      .run(nome, email, telefone ?? null, new Date().toISOString());
    return this.buscarPorId(r.lastInsertRowid);
  },

  atualizar(id, dados) {
    const atual = this.buscarPorId(id);
    if (!atual) return null;
    const novo = { ...atual, ...dados };
    db.prepare('UPDATE pacientes SET nome = ?, email = ?, telefone = ? WHERE id = ?')
      .run(novo.nome, novo.email, novo.telefone ?? null, id);
    return this.buscarPorId(id);
  },

  remover(id) {
    const r = db.prepare('DELETE FROM pacientes WHERE id = ?').run(id);
    return r.changes > 0;
  },
};
