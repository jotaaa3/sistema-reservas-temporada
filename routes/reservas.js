const express = require('express');
const router = express.Router();
const Reserva = require('../models/Reserva');
const { requireAuth } = require('../middleware/auth');
const { sanitizeInput, validateEmail, validateDates } = require('../middleware/security');
const multer = require('multer');
const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

// Configuração do multer para upload de arquivos
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = './uploads';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'reservas-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.xlsx', '.xls'];
    const ext = path.extname(file.originalname).toLowerCase();
    
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Apenas arquivos Excel (.xlsx, .xls) são permitidos'));
    }
  }
});

// Listar todas as reservas
router.get('/', requireAuth, async (req, res) => {
  try {
    const { status, data_inicio, data_fim, limit, search } = req.query;
    
    const reserva = new Reserva();
    const options = {};
    
    if (status) options.status = status;
    if (data_inicio) options.data_inicio = data_inicio;
    if (data_fim) options.data_fim = data_fim;
    if (limit) options.limit = parseInt(limit);
    
    let reservas = await reserva.findAll(options);
    
    // Aplicar busca por texto se fornecido
    if (search) {
      const searchLower = search.toLowerCase();
      reservas = reservas.filter(r => 
        r.nome_hospede.toLowerCase().includes(searchLower) ||
        r.codigo.toLowerCase().includes(searchLower) ||
        (r.telefone_hospede && r.telefone_hospede.includes(search)) ||
        (r.email_hospede && r.email_hospede.toLowerCase().includes(searchLower))
      );
    }
    
    // Contar total sem limite para paginação
    const totalReservas = await reserva.findAll({});
    const total = search ? reservas.length : totalReservas.length;
    
    res.json({
      success: true,
      data: reservas,
      total: total,
      filtered: reservas.length
    });

  } catch (error) {
    console.error('Erro ao listar reservas:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Buscar reserva por ID
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    
    const reserva = new Reserva();
    const reservaData = await reserva.findById(id);
    
    if (!reservaData) {
      return res.status(404).json({
        error: 'Reserva não encontrada'
      });
    }
    
    res.json({
      success: true,
      data: reservaData
    });

  } catch (error) {
    console.error('Erro ao buscar reserva:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Criar nova reserva
router.post('/', requireAuth, sanitizeInput, validateEmail, validateDates, async (req, res) => {
  try {
    const {
      nome_hospede,
      email_hospede,
      telefone_hospede,
      check_in,
      check_out,
      valor_total,
      observacoes
    } = req.body;

    // Validações obrigatórias
    if (!nome_hospede || !telefone_hospede || !check_in || !check_out) {
      return res.status(400).json({
        error: 'Nome do hóspede, telefone, check-in e check-out são obrigatórios'
      });
    }

    // Validar formato do telefone (pelo menos 10 dígitos)
    const telefoneLimpo = telefone_hospede.replace(/\D/g, '');
    if (telefoneLimpo.length < 10) {
      return res.status(400).json({
        error: 'Telefone deve ter pelo menos 10 dígitos'
      });
    }

    const reserva = new Reserva();
    const resultado = await reserva.create({
      nome_hospede,
      email_hospede,
      telefone_hospede,
      check_in,
      check_out,
      valor_total: valor_total ? parseFloat(valor_total) : null,
      observacoes
    });

    // Buscar a reserva criada para retornar com o código gerado
    const novaReserva = await reserva.findById(resultado.id);

    res.status(201).json({
      success: true,
      message: 'Reserva criada com sucesso',
      data: novaReserva
    });

  } catch (error) {
    console.error('Erro ao criar reserva:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Atualizar reserva
router.put('/:id', requireAuth, sanitizeInput, validateEmail, validateDates, async (req, res) => {
  try {
    const { id } = req.params;
    const {
      nome_hospede,
      email_hospede,
      telefone_hospede,
      check_in,
      check_out,
      valor_total,
      status,
      observacoes
    } = req.body;

    const reserva = new Reserva();
    
    // Verificar se a reserva existe
    const reservaExistente = await reserva.findById(id);
    if (!reservaExistente) {
      return res.status(404).json({
        error: 'Reserva não encontrada'
      });
    }

    // Validar telefone se fornecido
    if (telefone_hospede) {
      const telefoneLimpo = telefone_hospede.replace(/\D/g, '');
      if (telefoneLimpo.length < 10) {
        return res.status(400).json({
          error: 'Telefone deve ter pelo menos 10 dígitos'
        });
      }
    }

    await reserva.update(id, {
      nome_hospede,
      email_hospede,
      telefone_hospede,
      check_in,
      check_out,
      valor_total: valor_total ? parseFloat(valor_total) : null,
      status,
      observacoes
    });

    // Buscar a reserva atualizada
    const reservaAtualizada = await reserva.findById(id);

    res.json({
      success: true,
      message: 'Reserva atualizada com sucesso',
      data: reservaAtualizada
    });

  } catch (error) {
    console.error('Erro ao atualizar reserva:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Excluir reserva
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    
    const reserva = new Reserva();
    
    // Verificar se a reserva existe
    const reservaExistente = await reserva.findById(id);
    if (!reservaExistente) {
      return res.status(404).json({
        error: 'Reserva não encontrada'
      });
    }

    await reserva.delete(id);

    res.json({
      success: true,
      message: 'Reserva excluída com sucesso'
    });

  } catch (error) {
    console.error('Erro ao excluir reserva:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Importar reservas via Excel
router.post('/import', requireAuth, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'Nenhum arquivo enviado'
      });
    }

    const filePath = req.file.path;
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);

    if (data.length === 0) {
      return res.status(400).json({
        error: 'Arquivo Excel está vazio'
      });
    }

    const reserva = new Reserva();
    const resultados = {
      sucessos: 0,
      erros: 0,
      detalhes: []
    };

    // Processar cada linha do Excel
    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      
      try {
        // Mapear colunas do Excel (ajuste conforme necessário)
        const reservaData = {
          nome_hospede: row['Nome do Hóspede'] || row['nome_hospede'] || row['Nome'],
          email_hospede: row['Email'] || row['email_hospede'] || row['E-mail'],
          telefone_hospede: row['Telefone'] || row['telefone_hospede'] || row['Celular'],
          check_in: row['Check-in'] || row['check_in'] || row['Data Entrada'],
          check_out: row['Check-out'] || row['check_out'] || row['Data Saída'],
          valor_total: row['Valor'] || row['valor_total'] || row['Preço'],
          observacoes: row['Observações'] || row['observacoes'] || row['Notas']
        };

        // Validar dados obrigatórios
        if (!reservaData.nome_hospede || !reservaData.telefone_hospede || 
            !reservaData.check_in || !reservaData.check_out) {
          throw new Error('Dados obrigatórios ausentes');
        }

        await reserva.create(reservaData);
        resultados.sucessos++;
        resultados.detalhes.push({
          linha: i + 2, // +2 porque Excel começa em 1 e pula cabeçalho
          status: 'sucesso',
          mensagem: `Reserva criada para ${reservaData.nome_hospede}`
        });

      } catch (error) {
        resultados.erros++;
        resultados.detalhes.push({
          linha: i + 2,
          status: 'erro',
          mensagem: error.message
        });
      }
    }

    // Remover arquivo temporário
    fs.unlinkSync(filePath);

    res.json({
      success: true,
      message: 'Importação concluída',
      resultados
    });

  } catch (error) {
    console.error('Erro na importação:', error);
    
    // Remover arquivo temporário em caso de erro
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

// Obter estatísticas das reservas
router.get('/stats/overview', requireAuth, async (req, res) => {
  try {
    const reserva = new Reserva();
    const stats = await reserva.getStats();
    
    res.json({
      success: true,
      data: stats
    });

  } catch (error) {
    console.error('Erro ao obter estatísticas:', error);
    res.status(500).json({
      error: 'Erro interno do servidor'
    });
  }
});

module.exports = router;
