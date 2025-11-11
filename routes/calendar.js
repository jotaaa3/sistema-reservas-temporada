const express = require('express');
const router = express.Router();
const Reserva = require('../models/Reserva');
const { requireAuth } = require('../middleware/auth');
const ical = require('ical-generator');
const moment = require('moment');

// Obter calendário de reservas
router.get('/', requireAuth, async (req, res) => {
  try {
    const { inicio, fim } = req.query;
    
    const reserva = new Reserva();
    let reservas;
    
    if (inicio && fim) {
      reservas = await reserva.findByPeriod(inicio, fim);
    } else {
      // Por padrão, mostrar próximos 3 meses
      const dataInicio = moment().format('YYYY-MM-DD');
      const dataFim = moment().add(3, 'months').format('YYYY-MM-DD');
      reservas = await reserva.findByPeriod(dataInicio, dataFim);
    }
    
    res.json({
      success: true,
      data: reservas
    });

  } catch (error) {
    console.error('Erro ao obter calendário:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Exportar calendário em formato iCal
router.get('/export/ical', requireAuth, async (req, res) => {
  try {
    const reserva = new Reserva();
    const reservas = await reserva.findActive();
    
    // Criar calendário iCal
    const calendar = ical({
      name: 'Reservas - Casa de Temporada',
      description: 'Calendário de reservas da propriedade',
      timezone: 'America/Sao_Paulo'
    });
    
    // Adicionar eventos das reservas
    reservas.forEach(reservaData => {
      calendar.createEvent({
        start: moment(reservaData.check_in).toDate(),
        end: moment(reservaData.check_out).toDate(),
        summary: `Reserva - ${reservaData.nome_hospede}`,
        description: `
          Hóspede: ${reservaData.nome_hospede}
          Telefone: ${reservaData.telefone_hospede}
          Email: ${reservaData.email_hospede || 'Não informado'}
          Valor: R$ ${reservaData.valor_total || 'Não informado'}
          Código: ${reservaData.codigo}
          ${reservaData.observacoes ? `Observações: ${reservaData.observacoes}` : ''}
        `,
        location: 'Casa de Temporada',
        url: `${req.protocol}://${req.get('host')}/r/${reservaData.codigo}`,
        uid: `reserva-${reservaData.id}@casatemporada.com`
      });
    });
    
    // Configurar headers para download
    res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="reservas.ics"');
    
    res.send(calendar.toString());

  } catch (error) {
    console.error('Erro ao exportar iCal:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Obter reservas por período específico (para calendário)
router.get('/period/:inicio/:fim', requireAuth, async (req, res) => {
  try {
    const { inicio, fim } = req.params;
    
    const reserva = new Reserva();
    const reservas = await reserva.findByPeriod(inicio, fim);
    
    // Formatar dados para o calendário
    const eventos = reservas.map(reservaData => ({
      id: reservaData.id,
      title: reservaData.nome_hospede,
      start: reservaData.check_in,
      end: reservaData.check_out,
      color: getStatusColor(reservaData.status),
      extendedProps: {
        codigo: reservaData.codigo,
        telefone: reservaData.telefone_hospede,
        email: reservaData.email_hospede,
        valor: reservaData.valor_total,
        observacoes: reservaData.observacoes,
        status: reservaData.status
      }
    }));
    
    res.json({
      success: true,
      data: eventos
    });

  } catch (error) {
    console.error('Erro ao obter reservas do período:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Obter estatísticas do calendário
router.get('/stats', requireAuth, async (req, res) => {
  try {
    const reserva = new Reserva();
    const stats = await reserva.getStats();
    
    // Adicionar estatísticas específicas do calendário
    const hoje = moment().format('YYYY-MM-DD');
    const proximos7Dias = moment().add(7, 'days').format('YYYY-MM-DD');
    const proximos30Dias = moment().add(30, 'days').format('YYYY-MM-DD');
    
    const reservasProximos7Dias = await reserva.findByPeriod(hoje, proximos7Dias);
    const reservasProximos30Dias = await reserva.findByPeriod(hoje, proximos30Dias);
    
    stats.proximos7Dias = reservasProximos7Dias.length;
    stats.proximos30Dias = reservasProximos30Dias.length;
    
    // Calcular ocupação média
    const reservasAtivas = await reserva.findActive();
    const ocupacaoMedia = reservasAtivas.length > 0 ? 
      (reservasAtivas.length / 30) * 100 : 0; // Assumindo 30 dias como período de referência
    
    stats.ocupacaoMedia = Math.round(ocupacaoMedia);
    
    res.json({
      success: true,
      data: stats
    });

  } catch (error) {
    console.error('Erro ao obter estatísticas do calendário:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Função auxiliar para determinar cor do status
function getStatusColor(status) {
  const colors = {
    'confirmada': '#28a745',
    'pendente': '#ffc107',
    'cancelada': '#dc3545',
    'concluida': '#6c757d'
  };
  return colors[status] || '#007bff';
}

module.exports = router;
