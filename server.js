const express = require('express');
const session = require('express-session');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

// Importar configurações
const config = require('./config/config');

// Importar middlewares
const {
  helmetConfig,
  generalLimiter,
  customSecurityHeaders,
  preventClickjacking,
  preventMimeSniffing
} = require('./middleware/security');

const { addUserInfo } = require('./middleware/auth');

// Importar rotas
const authRoutes = require('./routes/auth');
const reservaRoutes = require('./routes/reservas');
const hospedeRoutes = require('./routes/hospedes');
const adminRoutes = require('./routes/admin');
const calendarRoutes = require('./routes/calendar');
const configRoutes = require('./routes/config');
const publicRoutes = require('./routes/public');

// Importar modelos para inicializar conexão
const getDatabase = require('./models/database');

class Server {
  constructor() {
    this.app = express();
    this.setupMiddleware();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  setupMiddleware() {
    // Configurações de segurança
    this.app.use(helmetConfig);
    this.app.use(preventClickjacking);
    this.app.use(preventMimeSniffing);
    this.app.use(customSecurityHeaders);
    
    // Rate limiting
    this.app.use(generalLimiter);
    
    // CORS
    this.app.use(cors({
      origin: process.env.NODE_ENV === 'production' ? false : true,
      credentials: true
    }));

    // Parsing de dados
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Configuração de sessão
    this.app.use(session(config.session));

    // Middleware para adicionar informações do usuário
    this.app.use(addUserInfo);

    // Arquivos estáticos
    this.app.use(express.static(path.join(__dirname, 'public')));
    this.app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

    // Criar diretórios necessários
    this.createDirectories();
  }

  setupRoutes() {
    // Rotas da API
    this.app.use('/api/auth', authRoutes);
    this.app.use('/api/reservas', reservaRoutes);
    this.app.use('/api/hospedes', hospedeRoutes);
    this.app.use('/api/calendar', calendarRoutes);
    this.app.use('/api/config', configRoutes);
    this.app.use('/api/public', publicRoutes);

    // Rotas administrativas
    this.app.use('/admin', adminRoutes);

    // Página pública de solicitação de reserva
    this.app.get('/booking', (req, res) => {
      const bookingPath = path.join(__dirname, 'views', 'booking.html');
      res.sendFile(bookingPath);
    });

    // Rota para páginas de hóspedes (deve vir por último)
    this.app.use('/', hospedeRoutes);

    // Rota raiz
    this.app.get('/', (req, res) => {
      res.redirect('/admin');
    });

    // Rota de saúde do servidor
    this.app.get('/health', (req, res) => {
      res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
      });
    });
  }

  setupErrorHandling() {
    // Middleware para capturar erros 404
    this.app.use((req, res) => {
      res.status(404).json({
        error: 'Página não encontrada',
        path: req.path
      });
    });

    // Middleware global de tratamento de erros
    this.app.use((err, req, res, next) => {
      console.error('Erro:', err);

      // Erro de validação
      if (err.name === 'ValidationError') {
        return res.status(400).json({
          error: 'Dados inválidos',
          details: err.message
        });
      }

      // Erro de banco de dados
      if (err.code === 'SQLITE_CONSTRAINT') {
        return res.status(400).json({
          error: 'Violação de restrição do banco de dados',
          details: 'Dados duplicados ou inválidos'
        });
      }

      // Erro interno do servidor
      res.status(500).json({
        error: 'Erro interno do servidor',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Algo deu errado'
      });
    });
  }

  createDirectories() {
    const directories = [
      './database',
      './uploads',
      './public/css',
      './public/js',
      './public/images',
      './views'
    ];

    directories.forEach(dir => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        console.log(`📁 Diretório criado: ${dir}`);
      }
    });
  }

  async start() {
    try {
      // Conectar ao banco de dados
      const db = getDatabase();
      await db.connect();

      // Iniciar servidor
      this.app.listen(config.server.port, config.server.host, () => {
        console.log('🚀 Servidor iniciado!');
        console.log(`📍 URL: http://${config.server.host}:${config.server.port}`);
        console.log(`🔐 Admin: http://${config.server.host}:${config.server.port}/admin`);
        console.log(`📊 Health: http://${config.server.host}:${config.server.port}/health`);
        console.log('✨ Sistema de Reservas por Temporada');
      });

    } catch (error) {
      console.error('❌ Erro ao iniciar servidor:', error);
      process.exit(1);
    }
  }
}

// Iniciar servidor se este arquivo for executado diretamente
if (require.main === module) {
  const server = new Server();
  server.start();
}

module.exports = Server;
