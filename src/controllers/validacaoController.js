const validacaoService = require('../services/validacaoService');

const criarValidacao = async (req, res) => {
  try {
    const { coleta_id, observacao } = req.body;
    const imagemUrl = req.file?.path; // se estiver usando multer para upload de imagem

    if (!coleta_id || !imagemUrl) {
      return res.status(400).json({ error: 'Coleta e imagem são obrigatórios' });
    }

    const novaValidacao = await validacaoService.criarValidacao(coleta_id, imagemUrl, observacao);
    res.status(201).json(novaValidacao);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const listarValidacoes = async (req, res) => {
  try {
    const validacoes = await validacaoService.listarValidacoes();
    res.json(validacoes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const buscarValidacaoPorId = async (req, res) => {
  try {
    const validacaoItem = await validacaoService.buscarValidacaoPorId(req.params.id);
    if (!validacaoItem) return res.status(404).json({ error: 'Validação não encontrada' });
    res.json(validacaoItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  criarValidacao,
  listarValidacoes,
  buscarValidacaoPorId
};
