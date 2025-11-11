// Configurações do sistema de reservas
module.exports = {
  // Configurações do servidor
  server: {
    port: process.env.PORT || 3000,
    host: process.env.HOST || 'localhost'
  },

  // Configurações do banco de dados
  database: {
    path: './database/reservas.db'
  },

  // Configurações da sessão
  session: {
    secret: process.env.SESSION_SECRET || 'sua-chave-secreta-aqui',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // true em produção com HTTPS
      maxAge: 24 * 60 * 60 * 1000 // 24 horas
    }
  },

  // Configurações da propriedade
  property: {
    name: 'Casa de Temporada Paradise',
    address: 'Rua das Flores, 123 - Bairro Centro',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '01234-567',
    phone: '(11) 99999-9999',
    email: 'contato@paradise.com',
    
    // Coordenadas para Google Maps (exemplo)
    coordinates: {
      lat: -23.5505,
      lng: -46.6333
    }
  },

  // Configurações do Wi-Fi
  wifi: {
    name: 'Paradise_WiFi',
    password: 'paradise2024'
  },

  // Configurações da fechadura
  lock: {
    prefix: '000',
    suffix: '#'
  },

  // Links de vídeos do YouTube
  videos: {
    tour: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    instructions: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    amenities: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
  },

  // Configurações de upload
  upload: {
    maxFileSize: 5 * 1024 * 1024, // 5MB
    allowedTypes: ['.xlsx', '.xls'],
    destination: './uploads/'
  },

  // Configurações de segurança
  security: {
    rateLimit: {
      windowMs: 15 * 60 * 1000, // 15 minutos
      max: 100 // máximo 100 requests por IP
    },
    bcryptRounds: 12
  }
};
