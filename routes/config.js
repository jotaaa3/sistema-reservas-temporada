const express = require('express');
const router = express.Router();
const Configuracao = require('../models/Configuracao');
const { requireAuth } = require('../middleware/auth');
const { sanitizeInput } = require('../middleware/security');

// Obter todas as configurações
router.get('/', requireAuth, async (req, res) => {
  try {
    const configuracao = new Configuracao();
    const configuracoes = await configuracao.getAllAsObject();
    
    res.json({
      success: true,
      data: configuracoes
    });

  } catch (error) {
    console.error('Erro ao obter configurações:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Obter configurações por categoria
router.get('/category/:categoria', requireAuth, async (req, res) => {
  try {
    const { categoria } = req.params;
    const configuracao = new Configuracao();
    
    let configuracoes;
    switch (categoria) {
      case 'propriedade':
        configuracoes = await configuracao.getPropertyConfig();
        break;
      case 'wifi':
        configuracoes = await configuracao.getWifiConfig();
        break;
      case 'fechadura':
        configuracoes = await configuracao.getLockConfig();
        break;
      case 'video':
        configuracoes = await configuracao.getVideoConfig();
        break;
      default:
        return res.status(400).json({
          error: 'Categoria inválida'
        });
    }
    
    res.json({
      success: true,
      data: configuracoes
    });

  } catch (error) {
    console.error('Erro ao obter configurações da categoria:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Atualizar configuração específica
router.put('/:chave', requireAuth, sanitizeInput, async (req, res) => {
  try {
    const { chave } = req.params;
    const { valor, descricao } = req.body;
    
    if (!valor) {
      return res.status(400).json({
        error: 'Valor é obrigatório'
      });
    }
    
    const configuracao = new Configuracao();
    await configuracao.set(chave, valor, descricao);
    
    res.json({
      success: true,
      message: 'Configuração atualizada com sucesso'
    });

  } catch (error) {
    console.error('Erro ao atualizar configuração:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Atualizar múltiplas configurações
router.put('/bulk', requireAuth, sanitizeInput, async (req, res) => {
  try {
    const { configuracoes } = req.body;
    
    if (!configuracoes || typeof configuracoes !== 'object') {
      return res.status(400).json({
        error: 'Configurações devem ser um objeto válido'
      });
    }
    
    const configuracao = new Configuracao();
    const resultados = [];
    
    for (const [chave, dados] of Object.entries(configuracoes)) {
      try {
        await configuracao.set(chave, dados.valor, dados.descricao);
        resultados.push({ chave, status: 'sucesso' });
      } catch (error) {
        resultados.push({ chave, status: 'erro', mensagem: error.message });
      }
    }
    
    res.json({
      success: true,
      message: 'Configurações atualizadas',
      resultados
    });

  } catch (error) {
    console.error('Erro ao atualizar configurações em lote:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Obter configuração específica
router.get('/:chave', requireAuth, async (req, res) => {
  try {
    const { chave } = req.params;
    
    const configuracao = new Configuracao();
    const config = await configuracao.findByKey(chave);
    
    if (!config) {
      return res.status(404).json({
        error: 'Configuração não encontrada'
      });
    }
    
    res.json({
      success: true,
      data: config
    });

  } catch (error) {
    console.error('Erro ao obter configuração:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Excluir configuração
router.delete('/:chave', requireAuth, async (req, res) => {
  try {
    const { chave } = req.params;
    
    const configuracao = new Configuracao();
    await configuracao.delete(chave);
    
    res.json({
      success: true,
      message: 'Configuração excluída com sucesso'
    });

  } catch (error) {
    console.error('Erro ao excluir configuração:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Resetar configurações para padrão
router.post('/reset', requireAuth, async (req, res) => {
  try {
    const configuracao = new Configuracao();
    
    // Configurações padrão
    const configuracoesPadrao = [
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

    for (const [chave, valor, descricao] of configuracoesPadrao) {
      await configuracao.set(chave, valor, descricao);
    }
    
    res.json({
      success: true,
      message: 'Configurações resetadas para padrão'
    });

  } catch (error) {
    console.error('Erro ao resetar configurações:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

module.exports = router;
