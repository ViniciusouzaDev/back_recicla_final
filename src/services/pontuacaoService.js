const { Pontuacao, Usuarios, RegistroPontuacao, sequelize } = require('../models');


const pontuacaoService = {
  async listarPontuacoes() {
    return await Pontuacao.findAll({
      include: {
        model: Usuarios,
        as: 'usuario', 
        attributes: ['usuario_id', 'nome', 'email']
      }
    });
  },

  async buscarPontuacaoPorId(id) {
    return await Pontuacao.findByPk(id, {
      include: {
        model: Usuarios,
        as: 'usuario', 
        attributes: ['usuario_id', 'nome', 'email']
      }
    });
  },

  // Buscar histórico de pontuações por usuário
  // Retorna RegistroPontuacao (que tem pontuacao_total) ao invés de Pontuacao
  async buscarPontuacoesPorUsuario(usuario_id) {
    try {
      const registros = await RegistroPontuacao.findAll({
        where: { usuario_id: parseInt(usuario_id, 10) },
        include: {
          model: Usuarios,
          as: 'usuario', 
          attributes: ['usuario_id', 'nome', 'email']
        },
        order: [['data_registro', 'DESC']],
        attributes: ['registro_pontuacao_id', 'usuario_id', 'pontos', 'data_registro', 'pontuacao_total']
      });

      // Serializa os objetos Sequelize para JSON e formata
      return registros.map(item => {
        const itemJson = item.toJSON ? item.toJSON() : item;
        return {
          pontuacao_id: itemJson.registro_pontuacao_id,
          registro_pontuacao_id: itemJson.registro_pontuacao_id,
          usuario_id: itemJson.usuario_id,
          pontos: itemJson.pontos,
          pontuacao_total: itemJson.pontuacao_total || 0,
          data_pontos: itemJson.data_registro,
          data_registro: itemJson.data_registro,
          usuario: itemJson.usuario
        };
      });
    } catch (error) {
      console.error('❌ Erro ao buscar pontuações por usuário:', error);
      // Fallback para a tabela Pontuacao se houver erro
      return await Pontuacao.findAll({
        where: { usuario_id },
        include: {
          model: Usuarios,
          as: 'usuario', 
          attributes: ['usuario_id', 'nome', 'email']
        },
        order: [['data_pontos', 'DESC']]
      });
    }
  },

  async criarPontuacao(data) {
    return await Pontuacao.create(data);
  },

  async atualizarPontuacao(id, data) {
    const pontuacao = await Pontuacao.findByPk(id);
    if (!pontuacao) return null;
    return await pontuacao.update(data);
  },

  async deletarPontuacao(id) {
    const pontuacao = await Pontuacao.findByPk(id);
    if (!pontuacao) return false;
    await pontuacao.destroy();
    return true;
  },

  async listarRanking() {
    // Usa a tabela de ranking ao invés de calcular na hora
    const rankingService = require('./rankingService');
    return await rankingService.listarRanking();
  },
};


module.exports = pontuacaoService;
