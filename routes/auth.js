const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');
const { loginLimiter, sanitizeInput, validateEmail } = require('../middleware/security');
const { requireAuth, redirectIfLoggedIn } = require('../middleware/auth');

// Login
router.post('/login', loginLimiter, sanitizeInput, validateEmail, async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({
        error: 'Email e senha são obrigatórios'
      });
    }

    const usuario = new Usuario();
    const user = await usuario.findByEmail(email);

    if (!user) {
      return res.status(401).json({
        error: 'Credenciais inválidas'
      });
    }

    const senhaValida = await usuario.verifyPassword(senha, user.senha);

    if (!senhaValida) {
      return res.status(401).json({
        error: 'Credenciais inválidas'
      });
    }

    // Criar sessão
    req.session.userId = user.id;
    req.session.userEmail = user.email;

    res.json({
      message: 'Login realizado com sucesso',
      user: {
        id: user.id,
        email: user.email,
        nome: user.nome
      }
    });

  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Logout
router.post('/logout', requireAuth, (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        error: 'Erro ao fazer logout'
      });
    }
    
    res.clearCookie('connect.sid');
    res.json({
      message: 'Logout realizado com sucesso'
    });
  });
});

// Verificar status da sessão
router.get('/status', (req, res) => {
  if (req.session && req.session.userId) {
    res.json({
      authenticated: true,
      user: {
        id: req.session.userId,
        email: req.session.userEmail
      }
    });
  } else {
    res.json({
      authenticated: false
    });
  }
});

// Alterar senha
router.put('/change-password', requireAuth, sanitizeInput, async (req, res) => {
  try {
    const { senhaAtual, novaSenha } = req.body;

    if (!senhaAtual || !novaSenha) {
      return res.status(400).json({
        error: 'Senha atual e nova senha são obrigatórias'
      });
    }

    if (novaSenha.length < 6) {
      return res.status(400).json({
        error: 'Nova senha deve ter pelo menos 6 caracteres'
      });
    }

    const usuario = new Usuario();
    const user = await usuario.findById(req.session.userId);

    if (!user) {
      return res.status(404).json({
        error: 'Usuário não encontrado'
      });
    }

    const senhaValida = await usuario.verifyPassword(senhaAtual, user.senha);

    if (!senhaValida) {
      return res.status(401).json({
        error: 'Senha atual incorreta'
      });
    }

    await usuario.changePassword(user.id, novaSenha);

    res.json({
      message: 'Senha alterada com sucesso'
    });

  } catch (error) {
    console.error('Erro ao alterar senha:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Atualizar perfil
router.put('/profile', requireAuth, sanitizeInput, validateEmail, async (req, res) => {
  try {
    const { nome, email } = req.body;

    if (!nome || !email) {
      return res.status(400).json({
        error: 'Nome e email são obrigatórios'
      });
    }

    const usuario = new Usuario();
    
    // Verificar se email já existe em outro usuário
    const existingUser = await usuario.findByEmail(email);
    if (existingUser && existingUser.id !== req.session.userId) {
      return res.status(400).json({
        error: 'Email já está em uso por outro usuário'
      });
    }

    await usuario.update(req.session.userId, { nome, email });

    // Atualizar sessão
    req.session.userEmail = email;

    res.json({
      message: 'Perfil atualizado com sucesso',
      user: {
        id: req.session.userId,
        email,
        nome
      }
    });

  } catch (error) {
    console.error('Erro ao atualizar perfil:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

module.exports = router;
