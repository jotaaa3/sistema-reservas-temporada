const getDatabase = require('./database');
const bcrypt = require('bcryptjs');

class Usuario {
  constructor() {
    this.db = getDatabase();
  }

  // Buscar usuário por email
  async findByEmail(email) {
    const sql = 'SELECT * FROM usuarios WHERE email = ?';
    return await this.db.get(sql, [email]);
  }

  // Buscar usuário por ID
  async findById(id) {
    const sql = 'SELECT * FROM usuarios WHERE id = ?';
    return await this.db.get(sql, [id]);
  }

  // Criar novo usuário
  async create(usuarioData) {
    const { email, senha, nome } = usuarioData;
    
    // Criptografar senha
    const senhaCriptografada = await bcrypt.hash(senha, 12);
    
    const sql = `
      INSERT INTO usuarios (email, senha, nome)
      VALUES (?, ?, ?)
    `;
    
    return await this.db.run(sql, [email, senhaCriptografada, nome]);
  }

  // Atualizar usuário
  async update(id, usuarioData) {
    const { email, nome } = usuarioData;
    
    const sql = `
      UPDATE usuarios 
      SET email = ?, nome = ?, atualizado_em = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    
    return await this.db.run(sql, [email, nome, id]);
  }

  // Alterar senha
  async changePassword(id, novaSenha) {
    const senhaCriptografada = await bcrypt.hash(novaSenha, 12);
    
    const sql = `
      UPDATE usuarios 
      SET senha = ?, atualizado_em = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    
    return await this.db.run(sql, [senhaCriptografada, id]);
  }

  // Verificar senha
  async verifyPassword(senha, senhaHash) {
    return await bcrypt.compare(senha, senhaHash);
  }

  // Listar todos os usuários
  async findAll() {
    const sql = 'SELECT id, email, nome, criado_em FROM usuarios ORDER BY nome';
    return await this.db.all(sql);
  }

  // Excluir usuário
  async delete(id) {
    const sql = 'DELETE FROM usuarios WHERE id = ?';
    return await this.db.run(sql, [id]);
  }
}

module.exports = Usuario;
