const express = require('express');
const router = express.Router();
const Reserva = require('../models/Reserva');
const getDatabase = require('../models/database');
const { sanitizeInput, validateEmail, validateDates } = require('../middleware/security');

// Endpoint público para criação de pedido de reserva (status pendente)
router.post('/reservas', sanitizeInput, validateEmail, validateDates, async (req, res) => {
  try {
    // Garantir que o banco está conectado
    const db = getDatabase();
    if (!db.db) {
      await db.connect();
    }

    const {
      nome_hospede,
      email_hospede,
      telefone_hospede,
      check_in,
      check_out,
      observacoes
    } = req.body;

    if (!nome_hospede || !telefone_hospede || !check_in || !check_out) {
      return res.status(400).json({ error: 'Nome, telefone, check-in e check-out são obrigatórios.' });
    }

    const telefoneLimpo = (telefone_hospede || '').replace(/\D/g, '');
    if (telefoneLimpo.length < 10) {
      return res.status(400).json({ error: 'Telefone inválido.' });
    }

    console.log('Criando reserva com dados:', { nome_hospede, check_in, check_out });

    const reserva = new Reserva();
    
    // Criar reserva
    const result = await reserva.create({
      nome_hospede,
      email_hospede: email_hospede || null,
      telefone_hospede,
      check_in,
      check_out,
      valor_total: null,
      observacoes: observacoes || null
    });

    console.log('Resultado da criação:', result);

    if (!result || !result.id) {
      throw new Error('Erro ao criar reserva: ID não retornado');
    }

    // Atualizar status para pendente
    await reserva.update(result.id, { 
      status: 'pendente',
      nome_hospede,
      email_hospede: email_hospede || null,
      telefone_hospede,
      check_in,
      check_out,
      valor_total: null,
      observacoes: observacoes || null
    });

    // Buscar a reserva criada
    const nova = await reserva.findById(result.id);

    if (!nova) {
      throw new Error('Reserva criada mas não encontrada');
    }

    console.log('Reserva criada com sucesso:', nova.codigo);

    res.status(201).json({ 
      success: true, 
      message: 'Pedido de reserva enviado com sucesso!', 
      data: nova 
    });
  } catch (error) {
    console.error('Erro ao criar reserva pública:', error);
    console.error('Stack:', error.stack);
    console.error('Mensagem:', error.message);
    res.status(500).json({ 
      error: 'Erro interno do servidor',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Erro ao processar reserva',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

module.exports = router;


