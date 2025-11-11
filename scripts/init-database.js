const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');
const fs = require('fs');

// Criar diretório database se não existir
const dbDir = path.dirname('./database/reservas.db');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Conectar ao banco de dados
const db = new sqlite3.Database('./database/reservas.db');

// Função para executar queries de forma assíncrona
const runAsync = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) {
        reject(err);
      } else {
        resolve({ id: this.lastID, changes: this.changes });
      }
    });
  });
};

// Função para executar queries de seleção
const getAsync = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
};

async function initializeDatabase() {
  try {
    console.log('🚀 Inicializando banco de dados...');

    // Criar tabela de usuários
    await runAsync(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        senha TEXT NOT NULL,
        nome TEXT NOT NULL,
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
        atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Criar tabela de reservas
    await runAsync(`
      CREATE TABLE IF NOT EXISTS reservas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        codigo TEXT UNIQUE NOT NULL,
        nome_hospede TEXT NOT NULL,
        email_hospede TEXT,
        telefone_hospede TEXT NOT NULL,
        check_in DATE NOT NULL,
        check_out DATE NOT NULL,
        valor_total DECIMAL(10,2),
        status TEXT DEFAULT 'confirmada',
        observacoes TEXT,
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
        atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Criar tabela de configurações
    await runAsync(`
      CREATE TABLE IF NOT EXISTS configuracoes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        chave TEXT UNIQUE NOT NULL,
        valor TEXT NOT NULL,
        descricao TEXT,
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
        atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Criar índices para melhor performance
    await runAsync(`CREATE INDEX IF NOT EXISTS idx_reservas_codigo ON reservas(codigo)`);
    await runAsync(`CREATE INDEX IF NOT EXISTS idx_reservas_datas ON reservas(check_in, check_out)`);
    await runAsync(`CREATE INDEX IF NOT EXISTS idx_reservas_status ON reservas(status)`);

    // Verificar se já existe usuário administrador
    const adminExists = await getAsync('SELECT id FROM usuarios WHERE email = ?', ['admin@reservas.com']);
    
    if (!adminExists) {
      // Criar usuário administrador padrão
      const senhaCriptografada = await bcrypt.hash('admin123', 12);
      
      await runAsync(`
        INSERT INTO usuarios (email, senha, nome)
        VALUES (?, ?, ?)
      `, ['admin@reservas.com', senhaCriptografada, 'Administrador']);
      
      console.log('✅ Usuário administrador criado:');
      console.log('   Email: admin@reservas.com');
      console.log('   Senha: admin123');
      console.log('   ⚠️  ALTERE ESSAS CREDENCIAIS APÓS O PRIMEIRO LOGIN!');
    } else {
      console.log('ℹ️  Usuário administrador já existe');
    }

    // Inserir configurações padrão
    const configuracoes = [
      ['propriedade_nome', 'Casa de Temporada Paradise', 'Nome da propriedade'],
      ['propriedade_endereco', 'Rua das Flores, 123 - Bairro Centro', 'Endereço completo'],
      ['propriedade_cidade', 'São Paulo', 'Cidade'],
      ['propriedade_estado', 'SP', 'Estado'],
      ['propriedade_cep', '01234-567', 'CEP'],
      ['propriedade_telefone', '(11) 99999-9999', 'Telefone de contato'],
      ['propriedade_email', 'contato@paradise.com', 'Email de contato'],
      ['propriedade_lat', '-23.5505', 'Latitude para Google Maps'],
      ['propriedade_lng', '-46.6333', 'Longitude para Google Maps'],
      ['wifi_nome', 'Paradise_WiFi', 'Nome da rede Wi-Fi'],
      ['wifi_senha', 'paradise2024', 'Senha do Wi-Fi'],
      ['fechadura_prefixo', '000', 'Prefixo da senha da fechadura'],
      ['fechadura_sufixo', '#', 'Sufixo da senha da fechadura'],
      ['video_tour', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'Link do vídeo tour'],
      ['video_instrucoes', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'Link do vídeo de instruções'],
      ['video_comodidades', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'Link do vídeo de comodidades']
    ];

    for (const [chave, valor, descricao] of configuracoes) {
      await runAsync(`
        INSERT OR IGNORE INTO configuracoes (chave, valor, descricao)
        VALUES (?, ?, ?)
      `, [chave, valor, descricao]);
    }

    console.log('✅ Configurações padrão inseridas');

    // Criar algumas reservas de exemplo (opcional)
    const reservasExemplo = [
      {
        codigo: 'ABC123',
        nome_hospede: 'João Silva',
        email_hospede: 'joao@email.com',
        telefone_hospede: '11999887766',
        check_in: '2024-02-01',
        check_out: '2024-02-05',
        valor_total: 800.00,
        observacoes: 'Hóspede VIP'
      },
      {
        codigo: 'DEF456',
        nome_hospede: 'Maria Santos',
        email_hospede: 'maria@email.com',
        telefone_hospede: '11988776655',
        check_in: '2024-02-10',
        check_out: '2024-02-15',
        valor_total: 1200.00,
        observacoes: 'Primeira vez na propriedade'
      }
    ];

    for (const reserva of reservasExemplo) {
      await runAsync(`
        INSERT OR IGNORE INTO reservas (
          codigo, nome_hospede, email_hospede, telefone_hospede,
          check_in, check_out, valor_total, observacoes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        reserva.codigo,
        reserva.nome_hospede,
        reserva.email_hospede,
        reserva.telefone_hospede,
        reserva.check_in,
        reserva.check_out,
        reserva.valor_total,
        reserva.observacoes
      ]);
    }

    console.log('✅ Reservas de exemplo criadas');
    console.log('🎉 Banco de dados inicializado com sucesso!');

  } catch (error) {
    console.error('❌ Erro ao inicializar banco de dados:', error);
  } finally {
    db.close();
  }
}

// Executar inicialização
initializeDatabase();
