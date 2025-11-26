const registroPontuacaoService = require('../services/registroPontuacaoService');

// Lista todos os registros
const listarRegistroPontuacao = async (req, res) => {
  try {
    const registros = await registroPontuacaoService.listar();
    res.json(registros);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Busca registro por ID
const buscarRegistroPontuacaoPorId = async (req, res) => {
  try {
    const registro = await registroPontuacaoService.buscarPorId(req.params.id);
    if (!registro) return res.status(404).json({ error: 'Registro de pontuação não encontrado' });
    res.json(registro);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Cria novo registro
const criarRegistroPontuacao = async (req, res) => {
  try {
    const novoRegistro = await registroPontuacaoService.criar(req.body);
    res.status(201).json(novoRegistro);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Atualiza registro existente
const atualizarRegistroPontuacao = async (req, res) => {
  try {
    const atualizado = await registroPontuacaoService.atualizar(req.params.id, req.body);
    if (!atualizado) return res.status(404).json({ error: 'Registro de pontuação não encontrado' });
    res.json(atualizado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Deleta registro
const deletarRegistroPontuacao = async (req, res) => {
  try {
    const deletado = await registroPontuacaoService.deletar(req.params.id);
    if (!deletado) return res.status(404).json({ error: 'Registro de pontuação não encontrado' });
    res.json({ message: 'Registro de pontuação deletado com sucesso' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Lista conquistas de um usuário específico
const listarConquistasPorUsuario = async (req, res) => {
  try {
    const usuario_id = Number(req.params.id);
    const conquistasUsuario = await registroPontuacaoService.listarPorUsuario(usuario_id);
    res.json(conquistasUsuario);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  listarRegistroPontuacao,
  buscarRegistroPontuacaoPorId,
  criarRegistroPontuacao,
  atualizarRegistroPontuacao,
  deletarRegistroPontuacao,
  listarConquistasPorUsuario,
};
