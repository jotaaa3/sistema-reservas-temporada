const getDatabase = require('./database');

class Configuracao {
  constructor() {
    this.db = getDatabase();
  }

  // Buscar configuração por chave
  async findByKey(chave) {
    const sql = 'SELECT * FROM configuracoes WHERE chave = ?';
    return await this.db.get(sql, [chave]);
  }

  // Buscar valor da configuração
  async getValue(chave) {
    const config = await this.findByKey(chave);
    return config ? config.valor : null;
  }

  // Definir configuração
  async set(chave, valor, descricao = null) {
    const sql = `
      INSERT OR REPLACE INTO configuracoes (chave, valor, descricao, atualizado_em)
      VALUES (?, ?, ?, CURRENT_TIMESTAMP)
    `;
    return await this.db.run(sql, [chave, valor, descricao]);
  }

  // Listar todas as configurações
  async findAll() {
    const sql = 'SELECT * FROM configuracoes ORDER BY chave';
    return await this.db.all(sql);
  }

  // Buscar configurações por categoria
  async findByCategory(categoria) {
    const sql = 'SELECT * FROM configuracoes WHERE chave LIKE ? ORDER BY chave';
    return await this.db.all(sql, [`${categoria}_%`]);
  }

  // Obter todas as configurações como objeto
  async getAllAsObject() {
    const configs = await this.findAll();
    const configObject = {};
    
    configs.forEach(config => {
      configObject[config.chave] = {
        valor: config.valor,
        descricao: config.descricao
      };
    });
    
    return configObject;
  }

  // Obter configurações da propriedade
  async getPropertyConfig() {
    const configs = await this.findByCategory('propriedade');
    const propertyConfig = {};
    
    configs.forEach(config => {
      const key = config.chave.replace('propriedade_', '');
      propertyConfig[key] = config.valor;
    });
    
    return propertyConfig;
  }

  // Obter configurações do Wi-Fi
  async getWifiConfig() {
    const configs = await this.findByCategory('wifi');
    const wifiConfig = {};
    
    configs.forEach(config => {
      const key = config.chave.replace('wifi_', '');
      wifiConfig[key] = config.valor;
    });
    
    return wifiConfig;
  }

  // Obter configurações da fechadura
  async getLockConfig() {
    const configs = await this.findByCategory('fechadura');
    const lockConfig = {};
    
    configs.forEach(config => {
      const key = config.chave.replace('fechadura_', '');
      lockConfig[key] = config.valor;
    });
    
    return lockConfig;
  }

  // Obter configurações dos vídeos
  async getVideoConfig() {
    const configs = await this.findByCategory('video');
    const videoConfig = {};
    
    configs.forEach(config => {
      const key = config.chave.replace('video_', '');
      videoConfig[key] = config.valor;
    });
    
    return videoConfig;
  }

  // Excluir configuração
  async delete(chave) {
    const sql = 'DELETE FROM configuracoes WHERE chave = ?';
    return await this.db.run(sql, [chave]);
  }
}

module.exports = Configuracao;
