const registroService = require('../services/registroService');

const listarRegistros = async (req, res) => {
  try {
    const usuarioId = req.usuario?.usuario_id || req.usuario?.id;
    if (!usuarioId) {
      return res.status(401).json({ 
        success: false,
        error: 'Usuário não autenticado' 
      });
    }
    
    const registros = await registroService.listarRegistrosPorUsuario(usuarioId);
    res.json({
      success: true,
      data: registros
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
};

const buscarRegistroPorId = async (req, res) => {
  try {
    const registroItem = await registroService.buscarRegistroPorId(req.params.id);
    if (!registroItem) return res.status(404).json({ error: 'Registro não encontrado' });
    res.json(registroItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const criarRegistro = async (req, res) => {
  try {
    const usuarioId = req.usuario?.usuario_id || req.usuario?.id;
    if (!usuarioId) {
      return res.status(401).json({ 
        success: false,
        error: 'Usuário não autenticado' 
      });
    }

    // Garante que o usuario_id seja do usuário autenticado
    const dadosRegistro = {
      ...req.body,
      usuario_id: usuarioId
    };

    const novoRegistro = await registroService.criarRegistro(dadosRegistro);
    res.status(201).json({
      success: true,
      data: novoRegistro
    });
  } catch (error) {
    res.status(400).json({ 
      success: false,
      error: error.message 
    });
  }
};

const atualizarRegistro = async (req, res) => {
  try {
    const registroAtualizado = await registroService.atualizarRegistro(req.params.id, req.body);
    if (!registroAtualizado) return res.status(404).json({ error: 'Registro não encontrado' });
    res.json(registroAtualizado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const deletarRegistro = async (req, res) => {
  try {
    const deletado = await registroService.deletarRegistro(req.params.id);
    if (!deletado) return res.status(404).json({ error: 'Registro não encontrado' });
    res.json({ message: 'Registro deletado com sucesso' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  listarRegistros,
  buscarRegistroPorId,
  criarRegistro,
  atualizarRegistro,
  deletarRegistro,
};
