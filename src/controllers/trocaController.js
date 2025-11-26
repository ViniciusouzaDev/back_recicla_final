const trocaService = require('../services/trocaService');

const listarTrocas = async (req, res) => {
  try {
    const trocas = await trocaService.listar();
    res.json(trocas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const buscarTrocaPorId = async (req, res) => {
  try {
    const trocaItem = await trocaService.buscarPorId(req.params.id);
    if (!trocaItem) return res.status(404).json({ error: 'Troca não encontrada' });
    res.json(trocaItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const criarTroca = async (req, res) => {
  try {
    const novaTroca = await trocaService.criar(req.body);
    res.status(201).json(novaTroca);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const atualizarTroca = async (req, res) => {
  try {
    const atualizado = await trocaService.atualizar(req.params.id, req.body);
    if (!atualizado) return res.status(404).json({ error: 'Troca não encontrada' });
    res.json(atualizado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const deletarTroca = async (req, res) => {
  try {
    const deletado = await trocaService.deletar(req.params.id);
    if (!deletado) return res.status(404).json({ error: 'Troca não encontrada' });
    res.json({ message: 'Troca deletada com sucesso' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  listarTrocas,
  buscarTrocaPorId,
  criarTroca,
  atualizarTroca,
  deletarTroca,
};
