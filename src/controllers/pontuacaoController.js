const pontuacaoService = require('../services/pontuacaoService');

// 📋 Lista todas as pontuações do usuário autenticado
const listarPontuacoes = async (req, res) => {
  try {
    const usuarioId = req.usuario?.usuario_id || req.usuario?.id;
    if (!usuarioId) {
      return res.status(401).json({ 
        success: false,
        error: 'Usuário não autenticado' 
      });
    }
    
    const pontuacoes = await pontuacaoService.buscarPontuacoesPorUsuario(usuarioId);
    res.json({
      success: true,
      data: pontuacoes
    });
  } catch (error) {
    console.error('Erro ao listar pontuações:', error);
    res.status(500).json({ 
      success: false,
      error: 'Erro interno ao listar pontuações.' 
    });
  }
};

// 🔍 Busca uma pontuação por ID
const buscarPontuacaoPorId = async (req, res) => {
  try {
    const pontuacao = await pontuacaoService.buscarPontuacaoPorId(req.params.id);
    if (!pontuacao) return res.status(404).json({ error: 'Pontuação não encontrada.' });
    res.json(pontuacao);
  } catch (error) {
    console.error('Erro ao buscar pontuação por ID:', error);
    res.status(500).json({ error: 'Erro interno ao buscar pontuação.' });
  }
};

// 👤 Busca todas as pontuações de um usuário
const buscarPontuacoesPorUsuario = async (req, res) => {
  try {
    const { usuario_id } = req.params;
    const pontuacoes = await pontuacaoService.buscarPontuacoesPorUsuario(usuario_id);

    // Nunca retornar erro se estiver vazio
    return res.json({
      success: true,
      data: pontuacoes || []
    });

  } catch (error) {
    console.error('Erro ao buscar pontuações por usuário:', error);
    res.status(500).json({ error: 'Erro interno ao buscar pontuações do usuário.' });
  }
};


// 🏆 Lista o ranking de usuários (ordenado do maior para o menor)
const listarRanking = async (req, res) => {
  try {
    const ranking = await pontuacaoService.listarRanking();
    res.json({
      success: true,
      data: ranking
    });
  } catch (error) {
    console.error('❌ Erro ao listar ranking:', error);
    res.status(500).json({ 
      success: false,
      error: 'Erro interno ao listar ranking.' 
    });
  }
};

// ➕ Cria uma nova pontuação
const criarPontuacao = async (req, res) => {
  try {
    const usuarioId = req.usuario?.usuario_id || req.usuario?.id;
    if (!usuarioId) {
      return res.status(401).json({ 
        success: false,
        error: 'Usuário não autenticado' 
      });
    }

    // Garante que o usuario_id seja do usuário autenticado
    const dadosPontuacao = {
      ...req.body,
      usuario_id: usuarioId
    };

    const novaPontuacao = await pontuacaoService.criarPontuacao(dadosPontuacao);
    res.status(201).json({
      success: true,
      data: novaPontuacao
    });
  } catch (error) {
    console.error('Erro ao criar pontuação:', error);
    res.status(400).json({ 
      success: false,
      error: error.message 
    });
  }
};

// ✏️ Atualiza uma pontuação existente
const atualizarPontuacao = async (req, res) => {
  try {
    const atualizada = await pontuacaoService.atualizarPontuacao(req.params.id, req.body);
    if (!atualizada) return res.status(404).json({ error: 'Pontuação não encontrada.' });
    res.json(atualizada);
  } catch (error) {
    console.error('Erro ao atualizar pontuação:', error);
    res.status(400).json({ error: error.message });
  }
};

// ❌ Deleta uma pontuação
const deletarPontuacao = async (req, res) => {
  try {
    const deletada = await pontuacaoService.deletarPontuacao(req.params.id);
    if (!deletada) return res.status(404).json({ error: 'Pontuação não encontrada.' });
    res.json({ message: 'Pontuação deletada com sucesso.' });
  } catch (error) {
    console.error('Erro ao deletar pontuação:', error);
    res.status(500).json({ error: 'Erro interno ao deletar pontuação.' });
  }
};

// 🔄 Sincronizar ranking
const sincronizarRanking = async (req, res) => {
  try {
    const rankingService = require('../services/rankingService');
    const resultado = await rankingService.sincronizarRanking();
    res.json({
      success: true,
      message: 'Ranking sincronizado com sucesso',
      ...resultado
    });
  } catch (error) {
    console.error('❌ Erro ao sincronizar ranking:', error);
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
};

module.exports = {
  listarPontuacoes,
  buscarPontuacaoPorId,
  buscarPontuacoesPorUsuario,
  listarRanking, 
  criarPontuacao,
  atualizarPontuacao,
  deletarPontuacao,
  sincronizarRanking,
};
