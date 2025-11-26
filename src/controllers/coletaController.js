const multer = require('multer');
const path = require('path');
const coletaService = require('../services/coletaService');

// ⚙️ Configuração do armazenamento de arquivos (pasta /uploads)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = `${Date.now()}${ext}`;
    cb(null, filename);
  },
});

// 📸 Configuração do upload (somente imagens)
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.jpg', '.jpeg', '.png'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) cb(null, true);
    else cb(new Error('Apenas arquivos JPG, JPEG e PNG são permitidos'));
  },
});

// 📋 Listar todas as coletas do usuário autenticado
const listarColetas = async (req, res) => {
  try {
    const usuarioId = req.user?.usuario_id || req.user?.id;
    if (!usuarioId) {
      return res.status(401).json({
        success: false,
        error: 'Usuário não autenticado'
      });
    }
    
    console.log('🔍 Buscando coletas para usuário:', usuarioId);
    const coletas = await coletaService.listarColetasPorUsuario(usuarioId);
    
    // Serializa os objetos Sequelize para JSON
    const coletasSerializadas = coletas.map(coleta => {
      try {
        return coleta.toJSON ? coleta.toJSON() : coleta;
      } catch (e) {
        console.error('Erro ao serializar coleta:', e);
        return coleta;
      }
    });
    
    console.log(`✅ Encontradas ${coletasSerializadas.length} coletas (incluindo finalizadas pelo coletor)`);
    res.json({
      success: true,
      data: coletasSerializadas
    });
  } catch (error) {
    console.error('❌ Erro ao listar coletas:', error);
    console.error('Stack trace:', error.stack);
    res.status(500).json({ 
      success: false,
      error: error.message || 'Erro interno do servidor'
    });
  }
};

// 📋 Listar coletas disponíveis (pendentes)
const listarColetasDisponiveis = async (req, res) => {
  try {
    const coletas = await coletaService.listarColetasDisponiveis();
    res.json({
      success: true,
      data: coletas
    });
  } catch (error) {
    console.error('❌ Erro ao listar coletas disponíveis:', error);
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
};

// ✅ Aceitar coleta
const aceitarColeta = async (req, res) => {
  try {
    const usuarioId = req.user?.usuario_id || req.user?.id;
    if (!usuarioId) {
      return res.status(401).json({
        success: false,
        error: 'Usuário não autenticado'
      });
    }

    // Aceita diferentes formatos de coletaId do frontend
    const coletaId = req.body.coletaId || req.body.coleta_id || req.body.id_coleta || req.body.idColeta;
    
    if (!coletaId) {
      return res.status(400).json({
        success: false,
        error: 'coletaId é obrigatório'
      });
    }

    // Usa o ID do usuário autenticado como coletor
    const coletaAtualizada = await coletaService.aceitarColeta(coletaId, usuarioId);
    
    res.json({
      success: true,
      message: 'Coleta aceita com sucesso',
      coleta: coletaAtualizada
    });
  } catch (error) {
    console.error('❌ Erro ao aceitar coleta:', error);
    res.status(400).json({ 
      success: false,
      error: error.message 
    });
  }
};

// 🔍 Buscar coleta por ID
const buscarColetaPorId = async (req, res) => {
  try {
    const coleta = await coletaService.buscarColetaPorId(req.params.id);
    if (!coleta) {
      return res.status(404).json({ 
        success: false,
        error: 'Coleta não encontrada' 
      });
    }
    res.json({
      success: true,
      data: coleta
    });
  } catch (error) {
    console.error('❌ Erro ao buscar coleta:', error);
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
};

// 🔍 Buscar detalhes completos da coleta para admin (inclui token e coletor)
const buscarDetalhesColetaAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const detalhes = await coletaService.buscarDetalhesColetaAdmin(id);
    res.json(detalhes);
  } catch (error) {
    console.error('❌ Erro ao buscar detalhes da coleta (admin):', error);
    res.status(404).json({ 
      error: error.message || 'Coleta não encontrada' 
    });
  }
};

// ➕ Adicionar pontos à coleta (admin)
const adicionarPontosColeta = async (req, res) => {
  try {
    const { coletaId, pontosUsuario, pontosColetor } = req.body;
    
    // Aceita diferentes formatos de coletaId
    const id = coletaId || req.body.coleta_id || req.body.id_coleta || req.body.idColeta;
    
    if (!id) {
      return res.status(400).json({ 
        success: false,
        error: 'coletaId é obrigatório' 
      });
    }

    const pontosUsuarioNum = pontosUsuario !== undefined ? parseInt(pontosUsuario, 10) : undefined;
    const pontosColetorNum = pontosColetor !== undefined ? parseInt(pontosColetor, 10) : undefined;

    const coletaAtualizada = await coletaService.adicionarPontosColeta(
      id, 
      pontosUsuarioNum, 
      pontosColetorNum
    );

    res.json({
      success: true,
      message: 'Pontos adicionados com sucesso',
      coleta: coletaAtualizada
    });
  } catch (error) {
    console.error('❌ Erro ao adicionar pontos:', error);
    res.status(400).json({ 
      success: false,
      error: error.message || 'Erro ao adicionar pontos' 
    });
  }
};

// ➕ Criar coleta (sem imagem)
const criarColeta = async (req, res) => {
  try {
    const usuarioId = req.user?.usuario_id || req.user?.id;
    if (!usuarioId) {
      return res.status(401).json({
        success: false,
        error: 'Usuário não autenticado'
      });
    }

    // Garante que o usuario_id seja do usuário autenticado
    const dadosColeta = {
      ...req.body,
      usuario_id: usuarioId
    };

    const novaColeta = await coletaService.criarColeta(dadosColeta);
    res.status(201).json({
      success: true,
      message: 'Coleta criada com sucesso',
      coleta: novaColeta
    });
  } catch (error) {
    console.error('❌ Erro ao criar coleta:', error);
    res.status(400).json({ 
      success: false,
      error: error.message 
    });
  }
};

// ✏️ Atualizar coleta existente
const atualizarColeta = async (req, res) => {
  try {
    const coletaAtualizada = await coletaService.atualizarColeta(req.params.id, req.body);
    if (!coletaAtualizada) {
      return res.status(404).json({ 
        success: false,
        error: 'Coleta não encontrada' 
      });
    }
    res.json({
      success: true,
      message: 'Coleta atualizada com sucesso',
      coleta: coletaAtualizada
    });
  } catch (error) {
    console.error('❌ Erro ao atualizar coleta:', error);
    res.status(400).json({ 
      success: false,
      error: error.message 
    });
  }
};

// ❌ Deletar coleta
const deletarColeta = async (req, res) => {
  try {
    const deletado = await coletaService.deletarColeta(req.params.id);
    if (!deletado) {
      return res.status(404).json({ 
        success: false,
        error: 'Coleta não encontrada' 
      });
    }
    res.json({ 
      success: true,
      message: 'Coleta deletada com sucesso' 
    });
  } catch (error) {
    console.error('❌ Erro ao deletar coleta:', error);
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
};

// 📤 Upload da coleta com imagem e IA
const uploadColeta = async (req, res) => {
  try {
    console.log('📸 Dados recebidos no upload:', {
      body: req.body,
      file: req.file?.filename,
      filePath: req.file?.path,
    });

    // Extrai campos do corpo - usa ID do usuário autenticado
    const usuario_id = req.user?.usuario_id || req.user?.id;
    const local_coleta = req.body.local_coleta;
    const data_coleta = req.body.data_coleta;
    const hora_coleta = req.body.hora_coleta;
    const tipo_residuo = req.body.tipo_residuo;
    const latitude = req.body.latitude;
    const longitude = req.body.longitude;
    const arquivo_coleta = req.file?.filename;

    // 🧩 Validações básicas
    if (!arquivo_coleta) {
      console.error('❌ Nenhuma imagem recebida');
      return res.status(400).json({ error: 'A imagem da coleta é obrigatória.' });
    }
    if (!usuario_id) {
      console.error('❌ Usuário não autenticado ou ID ausente');
      return res.status(400).json({ error: 'O ID do usuário é obrigatório.' });
    }
    if (!local_coleta || !data_coleta || !hora_coleta) {
      console.error('❌ Campos obrigatórios ausentes');
      return res.status(400).json({ error: 'Local, data e hora da coleta são obrigatórios.' });
    }

    console.log('🚀 Enviando dados para coletaService.uploadColeta:', {
      usuario_id,
      local_coleta,
      data_coleta,
      hora_coleta,
      tipo_residuo,
      latitude,
      longitude,
      arquivo_coleta,
    });

    const resultado = await coletaService.uploadColeta({
      usuario_id,
      local_coleta,
      data_coleta,
      hora_coleta,
      arquivo_coleta,
      tipo_residuo,
      latitude,
      longitude,
    });

    console.log('✅ Coleta processada com sucesso:', resultado);

    res.status(201).json({
      success: resultado.sucesso,
      message: resultado.sucesso
        ? 'Coleta criada com sucesso e processada pela IA.'
        : 'Coleta criada, mas houve falha na análise da IA.',
      coleta: resultado.coleta,
      resultadoIA: resultado.resultadoIA || null,
    });
  } catch (error) {
    console.error('🔥 Erro no uploadColeta:', error);
    res.status(500).json({ 
      success: false,
      error: error.message || 'Erro interno do servidor' 
    });
  }
};

// 📋 Listar coletas aceitas pelo usuário autenticado
const listarColetasAceitas = async (req, res) => {
  try {
    const usuarioId = req.user?.usuario_id || req.user?.id;
    if (!usuarioId) {
      return res.status(401).json({
        success: false,
        error: 'Usuário não autenticado'
      });
    }
    
    console.log('🔍 Buscando coletas aceitas para usuário:', usuarioId);
    const coletas = await coletaService.listarColetasAceitasPorUsuario(usuarioId);
    
    // Serializa os objetos Sequelize para JSON
    const coletasSerializadas = coletas.map(coleta => {
      try {
        return coleta.toJSON ? coleta.toJSON() : coleta;
      } catch (e) {
        console.error('Erro ao serializar coleta:', e);
        return coleta;
      }
    });
    
    console.log(`✅ Encontradas ${coletasSerializadas.length} coletas aceitas`);
    res.json({
      success: true,
      data: coletasSerializadas
    });
  } catch (error) {
    console.error('❌ Erro ao listar coletas aceitas:', error);
    console.error('Stack trace:', error.stack);
    res.status(500).json({ 
      success: false,
      error: error.message || 'Erro interno do servidor',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

module.exports = {
  listarColetas,
  listarColetasDisponiveis,
  listarColetasAceitas,
  buscarColetaPorId,
  buscarDetalhesColetaAdmin,
  adicionarPontosColeta,
  criarColeta,
  aceitarColeta,
  atualizarColeta,
  deletarColeta,
  upload,
  uploadColeta,
};
