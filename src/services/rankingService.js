const { Ranking, Usuarios, RegistroPontuacao } = require('../models');

const rankingService = {
  // Atualizar ou criar registro de ranking para um usuário
  async atualizarRankingUsuario(usuarioId, recalcularPosicoes = true) {
    try {
      // Calcula o total de pontos do usuário
      const total = await RegistroPontuacao.sum('pontos', {
        where: { usuario_id: usuarioId }
      }) || 0;

      // Busca ou cria registro de ranking
      const [ranking, created] = await Ranking.findOrCreate({
        where: { usuario_id: usuarioId },
        defaults: {
          usuario_id: usuarioId,
          pontuacao_total: total,
          data_atualizacao: new Date()
        }
      });

      // Se já existia, atualiza
      if (!created) {
        await ranking.update({
          pontuacao_total: total,
          data_atualizacao: new Date()
        });
      }

      // Recalcula todas as posições apenas se solicitado (para evitar múltiplas recalculações)
      if (recalcularPosicoes) {
        await this.recalcularPosicoes();
      }

      return ranking;
    } catch (error) {
      console.error('❌ Erro ao atualizar ranking do usuário:', error);
      throw error;
    }
  },

  // Recalcular todas as posições do ranking
  async recalcularPosicoes() {
    try {
      // Busca todos os rankings ordenados por pontuacao_total (maior para menor)
      const rankings = await Ranking.findAll({
        order: [['pontuacao_total', 'DESC']],
        include: [{
          model: Usuarios,
          as: 'usuario',
          attributes: ['usuario_id', 'nome', 'email', 'nivel_conta']
        }]
      });

      // Atualiza as posições
      for (let i = 0; i < rankings.length; i++) {
        await rankings[i].update({
          posicao: i + 1 // Posição começa em 1
        });
      }

      console.log(`✅ Posições recalculadas para ${rankings.length} usuários`);
      return rankings.length;
    } catch (error) {
      console.error('❌ Erro ao recalcular posições:', error);
      throw error;
    }
  },

  // Listar ranking completo (ordenado do maior para o menor)
  async listarRanking() {
    try {
      const rankings = await Ranking.findAll({
        include: [{
          model: Usuarios,
          as: 'usuario',
          attributes: ['usuario_id', 'nome', 'email', 'nivel_conta']
        }],
        order: [['pontuacao_total', 'DESC'], ['data_atualizacao', 'ASC']], // Maior pontuação primeiro, depois mais recente
        attributes: ['ranking_id', 'usuario_id', 'pontuacao_total', 'posicao', 'data_atualizacao']
      });

      // Serializa e formata a resposta
      return rankings.map(item => {
        const itemJson = item.toJSON ? item.toJSON() : item;
        return {
          posicao: itemJson.posicao || 0,
          usuario_id: itemJson.usuario_id,
          pontuacao_total: itemJson.pontuacao_total || 0,
          data_atualizacao: itemJson.data_atualizacao,
          usuario: itemJson.usuario ? {
            usuario_id: itemJson.usuario.usuario_id,
            nome: itemJson.usuario.nome,
            email: itemJson.usuario.email,
            nivel_conta: itemJson.usuario.nivel_conta
          } : null
        };
      });
    } catch (error) {
      console.error('❌ Erro ao listar ranking:', error);
      throw error;
    }
  },

  // Buscar posição de um usuário específico
  async buscarPosicaoUsuario(usuarioId) {
    try {
      const ranking = await Ranking.findOne({
        where: { usuario_id: usuarioId },
        include: [{
          model: Usuarios,
          as: 'usuario',
          attributes: ['usuario_id', 'nome', 'email', 'nivel_conta']
        }]
      });

      if (!ranking) {
        // Se não existe, cria e retorna
        return await this.atualizarRankingUsuario(usuarioId);
      }

      return ranking;
    } catch (error) {
      console.error('❌ Erro ao buscar posição do usuário:', error);
      throw error;
    }
  },

  // Sincronizar ranking para todos os usuários
  async sincronizarRanking() {
    try {
      console.log('🔄 Iniciando sincronização do ranking...');

      // Busca TODOS os usuários do sistema
      const todosUsuarios = await Usuarios.findAll({
        attributes: ['usuario_id']
      });

      console.log(`📊 Encontrados ${todosUsuarios.length} usuários no sistema`);

      let totalAtualizados = 0;
      let totalCriados = 0;
      let totalAtualizadosExistente = 0;

      // Para cada usuário, atualiza ou cria o ranking
      for (const usuario of todosUsuarios) {
        const usuarioId = usuario.usuario_id;
        
        // Verifica se já existe registro de ranking
        const rankingExistente = await Ranking.findOne({
          where: { usuario_id: usuarioId }
        });

        // Calcula o total de pontos do usuário
        const total = await RegistroPontuacao.sum('pontos', {
          where: { usuario_id: usuarioId }
        }) || 0;

        if (rankingExistente) {
          // Atualiza registro existente
          await rankingExistente.update({
            pontuacao_total: total,
            data_atualizacao: new Date()
          });
          totalAtualizadosExistente++;
        } else {
          // Cria novo registro
          await Ranking.create({
            usuario_id: usuarioId,
            pontuacao_total: total,
            data_atualizacao: new Date()
          });
          totalCriados++;
        }
        totalAtualizados++;
      }

      // Recalcula todas as posições após sincronizar
      console.log('🔄 Recalculando posições...');
      await this.recalcularPosicoes();

      console.log(`✅ Sincronização do ranking concluída!`);
      console.log(`   - Total de usuários processados: ${totalAtualizados}`);
      console.log(`   - Novos registros criados: ${totalCriados}`);
      console.log(`   - Registros atualizados: ${totalAtualizadosExistente}`);

      return { 
        sucesso: true, 
        usuariosAtualizados: totalAtualizados,
        novosRegistros: totalCriados,
        registrosAtualizados: totalAtualizadosExistente
      };
    } catch (error) {
      console.error('❌ Erro ao sincronizar ranking:', error);
      throw error;
    }
  }
};

module.exports = rankingService;

