const express = require('express');
const router = express.Router();
const Reserva = require('../models/Reserva');
const Configuracao = require('../models/Configuracao');

// Alias público para página do hóspede em /r/:codigo
// Redireciona para a rota de renderização já existente (/page/:codigo)
router.get('/r/:codigo', (req, res) => {
  const { codigo } = req.params;
  return res.redirect(`/page/${codigo}`);
});

// Buscar dados do hóspede por código (para página personalizada)
router.get('/:codigo', async (req, res) => {
  try {
    const { codigo } = req.params;
    
    const reserva = new Reserva();
    const reservaData = await reserva.findByCode(codigo);
    
    if (!reservaData) {
      return res.status(404).json({
        error: 'Reserva não encontrada'
      });
    }

    // Buscar configurações da propriedade
    const configuracao = new Configuracao();
    const propertyConfig = await configuracao.getPropertyConfig();
    const wifiConfig = await configuracao.getWifiConfig();
    const lockConfig = await configuracao.getLockConfig();
    const videoConfig = await configuracao.getVideoConfig();

    // Gerar senha da fechadura
    const senhaFechadura = reserva.generateLockPassword(reservaData.telefone_hospede);

    // Preparar dados para a página do hóspede
    const hospedeData = {
      reserva: {
        codigo: reservaData.codigo,
        nome_hospede: reservaData.nome_hospede,
        check_in: reservaData.check_in,
        check_out: reservaData.check_out,
        status: reservaData.status
      },
      propriedade: {
        nome: propertyConfig.nome || 'Casa de Temporada',
        endereco: propertyConfig.endereco || '',
        cidade: propertyConfig.cidade || '',
        estado: propertyConfig.estado || '',
        cep: propertyConfig.cep || '',
        telefone: propertyConfig.telefone || '',
        email: propertyConfig.email || '',
        coordenadas: {
          lat: parseFloat(propertyConfig.lat) || -23.5505,
          lng: parseFloat(propertyConfig.lng) || -46.6333
        }
      },
      wifi: {
        nome: wifiConfig.nome || 'WiFi_Guest',
        senha: wifiConfig.senha || 'guest123'
      },
      fechadura: {
        senha: senhaFechadura,
        prefixo: lockConfig.prefixo || '000',
        sufixo: lockConfig.sufixo || '#'
      },
      videos: {
        tour: videoConfig.tour || '',
        instrucoes: videoConfig.instrucoes || '',
        comodidades: videoConfig.comodidades || ''
      }
    };

    res.json({
      success: true,
      data: hospedeData
    });

  } catch (error) {
    console.error('Erro ao buscar dados do hóspede:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Renderizar página personalizada do hóspede
router.get('/page/:codigo', async (req, res) => {
  try {
    const { codigo } = req.params;
    
    const reserva = new Reserva();
    const reservaData = await reserva.findByCode(codigo);
    
    if (!reservaData) {
      return res.status(404).send(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Reserva não encontrada</title>
          <style>
            body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
            .error { color: #e74c3c; }
          </style>
        </head>
        <body>
          <h1 class="error">Reserva não encontrada</h1>
          <p>O código da reserva não foi encontrado ou pode ter expirado.</p>
        </body>
        </html>
      `);
    }

    // Buscar configurações
    const configuracao = new Configuracao();
    const propertyConfig = await configuracao.getPropertyConfig();
    const wifiConfig = await configuracao.getWifiConfig();
    const lockConfig = await configuracao.getLockConfig();
    const videoConfig = await configuracao.getVideoConfig();

    // Gerar senha da fechadura
    const senhaFechadura = reserva.generateLockPassword(reservaData.telefone_hospede);

    // Formatar datas
    const formatDate = (dateString) => {
      const date = new Date(dateString);
      return date.toLocaleDateString('pt-BR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    };

    // Gerar HTML da página
    const html = `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="robots" content="noindex, nofollow">
        <title>Bem-vindo, ${reservaData.nome_hospede}!</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
          }
          .container { 
            max-width: 800px; 
            margin: 0 auto; 
            background: white; 
            border-radius: 20px; 
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            overflow: hidden;
          }
          .header { 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white; 
            padding: 40px 30px; 
            text-align: center; 
          }
          .header h1 { font-size: 2.5em; margin-bottom: 10px; }
          .header p { font-size: 1.2em; opacity: 0.9; }
          .content { padding: 40px 30px; }
          .section { 
            margin-bottom: 30px; 
            padding: 25px; 
            background: #f8f9fa; 
            border-radius: 15px; 
            border-left: 5px solid #667eea;
          }
          .section h2 { 
            color: #333; 
            margin-bottom: 15px; 
            font-size: 1.4em;
            display: flex;
            align-items: center;
          }
          .section h2::before {
            content: '';
            width: 8px;
            height: 8px;
            background: #667eea;
            border-radius: 50%;
            margin-right: 10px;
          }
          .info-grid { 
            display: grid; 
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); 
            gap: 20px; 
            margin-top: 20px;
          }
          .info-item { 
            background: white; 
            padding: 20px; 
            border-radius: 10px; 
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          }
          .info-item h3 { color: #667eea; margin-bottom: 8px; }
          .info-item p { color: #666; line-height: 1.6; }
          .lock-code { 
            font-size: 2em; 
            font-weight: bold; 
            color: #e74c3c; 
            text-align: center; 
            background: #fdf2f2; 
            padding: 15px; 
            border-radius: 10px; 
            margin: 10px 0;
          }
          .wifi-info { 
            background: #e8f5e8; 
            padding: 15px; 
            border-radius: 10px; 
            margin: 10px 0;
          }
          .wifi-name { font-weight: bold; color: #27ae60; }
          .wifi-password { font-family: monospace; font-size: 1.2em; }
          .map-link { 
            display: inline-block; 
            background: #667eea; 
            color: white; 
            padding: 12px 25px; 
            text-decoration: none; 
            border-radius: 25px; 
            margin-top: 10px;
            transition: background 0.3s;
          }
          .map-link:hover { background: #5a6fd8; }
          .video-grid { 
            display: grid; 
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); 
            gap: 15px; 
            margin-top: 15px;
          }
          .video-link { 
            background: #ff6b6b; 
            color: white; 
            padding: 15px; 
            text-decoration: none; 
            border-radius: 10px; 
            text-align: center;
            transition: background 0.3s;
          }
          .video-link:hover { background: #ff5252; }
          .dates { 
            display: flex; 
            justify-content: space-between; 
            margin: 20px 0;
            flex-wrap: wrap;
            gap: 15px;
          }
          .date-item { 
            flex: 1; 
            min-width: 200px; 
            text-align: center; 
            background: white; 
            padding: 20px; 
            border-radius: 10px; 
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          }
          .date-label { color: #666; font-size: 0.9em; margin-bottom: 5px; }
          .date-value { color: #333; font-size: 1.1em; font-weight: bold; }
          @media (max-width: 768px) {
            .header h1 { font-size: 2em; }
            .content { padding: 20px; }
            .section { padding: 20px; }
            .dates { flex-direction: column; }
            .info-grid { grid-template-columns: 1fr; }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Bem-vindo, ${reservaData.nome_hospede}!</h1>
            <p>Suas informações de hospedagem</p>
          </div>
          
          <div class="content">
            <div class="section">
              <h2>📅 Datas da sua estadia</h2>
              <div class="dates">
                <div class="date-item">
                  <div class="date-label">Check-in</div>
                  <div class="date-value">${formatDate(reservaData.check_in)}</div>
                </div>
                <div class="date-item">
                  <div class="date-label">Check-out</div>
                  <div class="date-value">${formatDate(reservaData.check_out)}</div>
                </div>
              </div>
            </div>

            <div class="section">
              <h2>🔐 Senha da fechadura</h2>
              <div class="lock-code">${senhaFechadura}</div>
              <p><strong>Instruções:</strong> Digite esta senha na fechadura eletrônica para acessar a propriedade.</p>
            </div>

            <div class="section">
              <h2>📶 Acesso ao Wi-Fi</h2>
              <div class="wifi-info">
                <div class="wifi-name">Nome da rede: ${wifiConfig.nome}</div>
                <div class="wifi-password">Senha: ${wifiConfig.senha}</div>
              </div>
            </div>

            <div class="section">
              <h2>📍 Localização</h2>
              <div class="info-item">
                <h3>Endereço completo</h3>
                <p>${propertyConfig.endereco}<br>
                ${propertyConfig.cidade} - ${propertyConfig.estado}<br>
                CEP: ${propertyConfig.cep}</p>
                <a href="https://maps.google.com/?q=${propertyConfig.lat},${propertyConfig.lng}" 
                   target="_blank" class="map-link">
                  📍 Ver no Google Maps
                </a>
              </div>
            </div>

            <div class="section">
              <h2>📞 Contatos importantes</h2>
              <div class="info-grid">
                <div class="info-item">
                  <h3>Telefone da propriedade</h3>
                  <p>${propertyConfig.telefone}</p>
                </div>
                <div class="info-item">
                  <h3>Email de contato</h3>
                  <p>${propertyConfig.email}</p>
                </div>
              </div>
            </div>

            <div class="section">
              <h2>🎥 Vídeos informativos</h2>
              <div class="video-grid">
                ${videoConfig.tour ? `
                  <a href="${videoConfig.tour}" target="_blank" class="video-link">
                    🏠 Tour da propriedade
                  </a>
                ` : ''}
                ${videoConfig.instrucoes ? `
                  <a href="${videoConfig.instrucoes}" target="_blank" class="video-link">
                    📋 Instruções de uso
                  </a>
                ` : ''}
                ${videoConfig.comodidades ? `
                  <a href="${videoConfig.comodidades}" target="_blank" class="video-link">
                    ✨ Comodidades
                  </a>
                ` : ''}
              </div>
            </div>

            <div class="section">
              <h2>📋 Regras importantes</h2>
              <div class="info-item">
                <ul style="color: #666; line-height: 1.8; padding-left: 20px;">
                  <li>Check-in a partir das 15:00</li>
                  <li>Check-out até as 11:00</li>
                  <li>Respeite os vizinhos após 22:00</li>
                  <li>Mantenha a propriedade limpa</li>
                  <li>Em caso de emergência, ligue para ${propertyConfig.telefone}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    res.send(html);

  } catch (error) {
    console.error('Erro ao renderizar página do hóspede:', error);
    res.status(500).send(`
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Erro</title>
        <style>
          body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
          .error { color: #e74c3c; }
        </style>
      </head>
      <body>
        <h1 class="error">Erro interno</h1>
        <p>Ocorreu um erro ao carregar suas informações. Tente novamente mais tarde.</p>
      </body>
      </html>
    `);
  }
});

module.exports = router;
