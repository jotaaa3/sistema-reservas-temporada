const express = require('express');
const router = express.Router();
const path = require('path');
const { requireAuthRedirect, redirectIfLoggedIn } = require('../middleware/auth');

// Página de login
router.get('/login', redirectIfLoggedIn, (req, res) => {
  res.sendFile(path.join(__dirname, '../views/login.html'));
});

// Página principal do admin
router.get('/', requireAuthRedirect, (req, res) => {
  res.sendFile(path.join(__dirname, '../views/admin.html'));
});

// Página de reservas
router.get('/reservas', requireAuthRedirect, (req, res) => {
  res.sendFile(path.join(__dirname, '../views/reservas.html'));
});

// Página de configurações
router.get('/configuracoes', requireAuthRedirect, (req, res) => {
  res.sendFile(path.join(__dirname, '../views/configuracoes.html'));
});

// Página de estatísticas
router.get('/estatisticas', requireAuthRedirect, (req, res) => {
  res.sendFile(path.join(__dirname, '../views/estatisticas.html'));
});

module.exports = router;
