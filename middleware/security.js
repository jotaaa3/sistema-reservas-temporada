const rateLimit = require('express-rate-limit');
const helmet = require('helmet');

// Rate limiting para login
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // máximo 5 tentativas de login por IP
  message: {
    error: 'Muitas tentativas de login. Tente novamente em 15 minutos.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Rate limiting geral
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por IP
  message: {
    error: 'Muitas requisições. Tente novamente em alguns minutos.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Rate limiting para API
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 200, // máximo 200 requests por IP
  message: {
    error: 'Muitas requisições à API. Tente novamente em alguns minutos.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Configuração do Helmet para segurança
const helmetConfig = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      fontSrc: ["'self'", "https://cdnjs.cloudflare.com"],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"],
    },
  },
  crossOriginEmbedderPolicy: false
});

// Middleware para prevenir clickjacking
function preventClickjacking(req, res, next) {
  res.setHeader('X-Frame-Options', 'DENY');
  next();
}

// Middleware para prevenir MIME type sniffing
function preventMimeSniffing(req, res, next) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
}

// Middleware para adicionar headers de segurança personalizados
function customSecurityHeaders(req, res, next) {
  // Prevenir cache de páginas sensíveis
  if (req.path.startsWith('/admin')) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  }
  
  // Adicionar referrer policy
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  next();
}

// Middleware para sanitizar entrada de dados
function sanitizeInput(req, res, next) {
  // Função para sanitizar strings
  const sanitizeString = (str) => {
    if (typeof str !== 'string') return str;
    return str
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<[^>]*>/g, '')
      .trim();
  };

  // Sanitizar body
  if (req.body) {
    for (const key in req.body) {
      if (typeof req.body[key] === 'string') {
        req.body[key] = sanitizeString(req.body[key]);
      }
    }
  }

  // Sanitizar query parameters
  if (req.query) {
    for (const key in req.query) {
      if (typeof req.query[key] === 'string') {
        req.query[key] = sanitizeString(req.query[key]);
      }
    }
  }

  next();
}

// Middleware para validar formato de email
function validateEmail(req, res, next) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (req.body.email && !emailRegex.test(req.body.email)) {
    return res.status(400).json({
      error: 'Formato de email inválido'
    });
  }
  
  next();
}

// Middleware para validar datas
function validateDates(req, res, next) {
  const { check_in, check_out } = req.body;
  
  if (check_in && check_out) {
    const checkInDate = new Date(check_in);
    const checkOutDate = new Date(check_out);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (checkInDate < today) {
      return res.status(400).json({
        error: 'Data de check-in não pode ser anterior a hoje'
      });
    }
    
    if (checkOutDate <= checkInDate) {
      return res.status(400).json({
        error: 'Data de check-out deve ser posterior ao check-in'
      });
    }
  }
  
  next();
}

module.exports = {
  loginLimiter,
  generalLimiter,
  apiLimiter,
  helmetConfig,
  preventClickjacking,
  preventMimeSniffing,
  customSecurityHeaders,
  sanitizeInput,
  validateEmail,
  validateDates
};
