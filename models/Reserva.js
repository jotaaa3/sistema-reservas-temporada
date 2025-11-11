const getDatabase = require('./database');

class Reserva {
  constructor() {
    this.db = getDatabase();
  }

  // Gerar código único para a reserva
  generateCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  // Verificar se código já existe
  async codeExists(codigo) {
    const sql = 'SELECT id FROM reservas WHERE codigo = ?';
    const result = await this.db.get(sql, [codigo]);
    return !!result;
  }

  // Gerar código único disponível
  async generateUniqueCode() {
    let codigo;
    let exists = true;
    
    while (exists) {
      codigo = this.generateCode();
      exists = await this.codeExists(codigo);
    }
    
    return codigo;
  }

  // Criar nova reserva
  async create(reservaData) {
    const {
      nome_hospede,
      email_hospede,
      telefone_hospede,
      check_in,
      check_out,
      valor_total,
      observacoes
    } = reservaData;

    // Gerar código único
    const codigo = await this.generateUniqueCode();

    const sql = `
      INSERT INTO reservas (
        codigo, nome_hospede, email_hospede, telefone_hospede,
        check_in, check_out, valor_total, observacoes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    return await this.db.run(sql, [
      codigo,
      nome_hospede,
      email_hospede || null,
      telefone_hospede,
      check_in,
      check_out,
      valor_total || null,
      observacoes || null
    ]);
  }

  // Buscar reserva por ID
  async findById(id) {
    const sql = 'SELECT * FROM reservas WHERE id = ?';
    return await this.db.get(sql, [id]);
  }

  // Buscar reserva por código
  async findByCode(codigo) {
    const sql = 'SELECT * FROM reservas WHERE codigo = ?';
    return await this.db.get(sql, [codigo]);
  }

  // Listar todas as reservas
  async findAll(options = {}) {
    let sql = 'SELECT * FROM reservas';
    const params = [];

    // Filtros opcionais
    if (options.status) {
      sql += ' WHERE status = ?';
      params.push(options.status);
    }

    if (options.data_inicio) {
      const whereClause = options.status ? ' AND' : ' WHERE';
      sql += `${whereClause} check_in >= ?`;
      params.push(options.data_inicio);
    }

    if (options.data_fim) {
      const whereClause = sql.includes('WHERE') ? ' AND' : ' WHERE';
      sql += `${whereClause} check_out <= ?`;
      params.push(options.data_fim);
    }

    sql += ' ORDER BY check_in DESC';

    if (options.limit) {
      sql += ' LIMIT ?';
      params.push(options.limit);
    }

    return await this.db.all(sql, params);
  }

  // Atualizar reserva
  async update(id, reservaData) {
    const {
      nome_hospede,
      email_hospede,
      telefone_hospede,
      check_in,
      check_out,
      valor_total,
      status,
      observacoes
    } = reservaData;

    const sql = `
      UPDATE reservas 
      SET nome_hospede = ?, email_hospede = ?, telefone_hospede = ?,
          check_in = ?, check_out = ?, valor_total = ?, status = ?,
          observacoes = ?, atualizado_em = CURRENT_TIMESTAMP
      WHERE id = ?
    `;

    return await this.db.run(sql, [
      nome_hospede,
      email_hospede || null,
      telefone_hospede,
      check_in,
      check_out,
      valor_total || null,
      status || 'confirmada',
      observacoes || null,
      id
    ]);
  }

  // Excluir reserva
  async delete(id) {
    const sql = 'DELETE FROM reservas WHERE id = ?';
    return await this.db.run(sql, [id]);
  }

  // Buscar reservas por período
  async findByPeriod(dataInicio, dataFim) {
    const sql = `
      SELECT * FROM reservas 
      WHERE check_in <= ? AND check_out >= ?
      ORDER BY check_in ASC
    `;
    return await this.db.all(sql, [dataFim, dataInicio]);
  }

  // Buscar reservas ativas (check-in hoje ou futuro)
  async findActive() {
    const sql = `
      SELECT * FROM reservas 
      WHERE check_out >= date('now')
      ORDER BY check_in ASC
    `;
    return await this.db.all(sql);
  }

  // Gerar senha da fechadura
  generateLockPassword(telefone) {
    const ultimos4Digitos = telefone.slice(-4);
    return `000${ultimos4Digitos}#`;
  }

  // Estatísticas das reservas
  async getStats() {
    const stats = {};

    // Total de reservas
    const totalResult = await this.db.get('SELECT COUNT(*) as total FROM reservas');
    stats.total = totalResult.total;

    // Reservas confirmadas
    const confirmadasResult = await this.db.get(
      'SELECT COUNT(*) as total FROM reservas WHERE status = ?',
      ['confirmada']
    );
    stats.confirmadas = confirmadasResult.total;

    // Reservas canceladas
    const canceladasResult = await this.db.get(
      'SELECT COUNT(*) as total FROM reservas WHERE status = ?',
      ['cancelada']
    );
    stats.canceladas = canceladasResult.total;

    // Receita total
    const receitaResult = await this.db.get(
      'SELECT SUM(valor_total) as total FROM reservas WHERE status = ?',
      ['confirmada']
    );
    stats.receitaTotal = receitaResult.total || 0;

    // Próximas reservas (próximos 7 dias)
    const proximasResult = await this.db.get(`
      SELECT COUNT(*) as total FROM reservas 
      WHERE check_in BETWEEN date('now') AND date('now', '+7 days')
      AND status = 'confirmada'
    `);
    stats.proximasReservas = proximasResult.total;

    return stats;
  }
}

module.exports = Reserva;
