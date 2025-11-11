// Middleware de autenticação
function requireAuth(req, res, next) {
  if (req.session && req.session.userId) {
    return next();
  } else {
    return res.status(401).json({ 
      error: 'Acesso negado. Faça login para continuar.' 
    });
  }
}

// Middleware para páginas administrativas (redireciona para login)
function requireAuthRedirect(req, res, next) {
  if (req.session && req.session.userId) {
    return next();
  } else {
    return res.redirect('/admin/login');
  }
}

// Middleware para verificar se já está logado (evita acesso duplo ao login)
function redirectIfLoggedIn(req, res, next) {
  if (req.session && req.session.userId) {
    return res.redirect('/admin');
  } else {
    return next();
  }
}

// Middleware para adicionar informações do usuário à requisição
async function addUserInfo(req, res, next) {
  if (req.session && req.session.userId) {
    try {
      const Usuario = require('../models/Usuario');
      const usuario = new Usuario();
      const user = await usuario.findById(req.session.userId);
      
      if (user) {
        req.user = {
          id: user.id,
          email: user.email,
          nome: user.nome
        };
      }
    } catch (error) {
      console.error('Erro ao buscar informações do usuário:', error);
    }
  }
  next();
}

module.exports = {
  requireAuth,
  requireAuthRedirect,
  redirectIfLoggedIn,
  addUserInfo
};
