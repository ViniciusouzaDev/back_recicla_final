const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');
const { Usuarios, RegistroPontuacao } = require('../models');

const usuarioService = {
  // Listar todos os usuários (sem expor senha)
  async listarUsuarios() {
    return await Usuarios.findAll({
      attributes: { exclude: ['senha'] }
    });
  },

  // Buscar usuário por ID
  async buscarUsuarioPorId(id) {
    return await Usuarios.findByPk(id, {
      attributes: { exclude: ['senha'] }
    });
  },

  // Buscar usuário por e-mail ou CPF (para evitar duplicidade)
  async buscarPorEmailOuCpf(email, cpf) {
    return await Usuarios.findOne({
      where: {
        [Op.or]: [{ email }, { cpf }]
      }
    });
  },

  // Criar usuário
  async criarUsuario(data) {
    if (data.senha) {
      data.senha = await bcrypt.hash(data.senha, 10);
    }
    data.nivel_conta = 'bronze';
    return await Usuarios.create(data);
  },

  // Atualizar usuário
  async atualizarUsuario(id, data) {
    const usuario = await Usuarios.findByPk(id);
    if (!usuario) return null;

    if (data.senha) {
      data.senha = await bcrypt.hash(data.senha, 10);
    }

    if (data.pontuacao_total !== undefined) {
      data.nivel_conta = this.calcularNivel(data.pontuacao_total);
    }

    return await usuario.update(data);
  },

  // Deletar usuário
  async deletarUsuario(id) {
    const usuario = await Usuarios.findByPk(id);
    if (!usuario) return false;
    await usuario.destroy();
    return true;
  },

  // Calcular nível de conta baseado na pontuação total
  calcularNivel(totalPontos) {
    if (totalPontos >= 1000) return 'diamante';
    if (totalPontos >= 750) return 'platina';
    if (totalPontos >= 500) return 'ouro';
    if (totalPontos >= 250) return 'prata';
    return 'bronze';
  },

  // Atualizar nível automaticamente com base na tabela de pontuação
  async atualizarNivelPorPontuacao(usuario_id) {
    const total = await RegistroPontuacao.sum('pontos', { where: { usuario_id } });
    const usuario = await Usuarios.findByPk(usuario_id);
    if (!usuario) return null;

    const novoNivel = this.calcularNivel(total || 0);
    if (usuario.nivel_conta !== novoNivel) {
      usuario.nivel_conta = novoNivel;
      await usuario.save();
    }
    return usuario;
  },

  // Login: valida usuário e senha
  async login(email, senha) {
    const usuario = await Usuarios.findOne({ where: { email } });
    if (!usuario) return null;

    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) return false;

    return usuario; // controller gera o token JWT
  },

  // Calcular progresso do usuário (soma total de pontos)
  async calcularProgresso(usuario_id) {
    try {
      const usuarioIdNum = parseInt(usuario_id, 10);
      if (isNaN(usuarioIdNum)) {
        console.error('❌ ID de usuário inválido para calcular progresso:', usuario_id);
        return 0;
      }
      
      const total = await RegistroPontuacao.sum('pontos', { 
        where: { usuario_id: usuarioIdNum } 
      });
      
      console.log(`📊 Pontuação total calculada para usuário ${usuarioIdNum}: ${total || 0}`);
      return total || 0;
    } catch (error) {
      console.error('❌ Erro ao calcular progresso:', error);
      return 0;
    }
  },

  // Buscar conquistas do usuário
  async buscarConquistas(usuario_id) {
    const registros = await RegistroPontuacao.findAll({ where: { usuario_id } });
    const conquistas = [];
    if (registros.length >= 10) conquistas.push("10 primeiras pontuações");
    if (registros.length >= 50) conquistas.push("50 registros completados");
    return conquistas;
  },

  // Histórico de pontuação do usuário
  async buscarHistorico(usuario_id) {
    try {
      const historico = await RegistroPontuacao.findAll({
        where: { usuario_id: parseInt(usuario_id, 10) },
        order: [['data_registro', 'DESC']], // Mais recentes primeiro
        attributes: ['registro_pontuacao_id', 'pontos', 'data_registro', 'pontuacao_total']
      });
      
      // Serializa os objetos Sequelize para JSON
      return historico.map(item => {
        const itemJson = item.toJSON ? item.toJSON() : item;
        return {
          id: itemJson.registro_pontuacao_id,
          pontos: itemJson.pontos,
          data_registro: itemJson.data_registro,
          pontuacao_total: itemJson.pontuacao_total || 0
        };
      });
    } catch (error) {
      console.error('❌ Erro ao buscar histórico:', error);
      return [];
    }
  },

  // Sincronizar pontuacao_total para todos os registros existentes
  async sincronizarPontuacaoTotal() {
    try {
      console.log('🔄 Iniciando sincronização de pontuacao_total...');
      
      // Busca todos os usuários únicos que têm registros de pontuação
      const usuariosComPontuacao = await RegistroPontuacao.findAll({
        attributes: ['usuario_id'],
        group: ['usuario_id'],
        raw: true
      });

      let totalAtualizados = 0;

      for (const item of usuariosComPontuacao) {
        const usuarioId = item.usuario_id;
        
        // Calcula o total de pontos do usuário
        const total = await RegistroPontuacao.sum('pontos', {
          where: { usuario_id: usuarioId }
        });

        // Atualiza todos os registros do usuário com o total
        const [linhasAfetadas] = await RegistroPontuacao.update(
          { pontuacao_total: total || 0 },
          { where: { usuario_id: usuarioId } }
        );

        totalAtualizados += linhasAfetadas;
        console.log(`✅ Usuário ${usuarioId}: ${linhasAfetadas} registros atualizados com total ${total || 0}`);
      }

      console.log(`✅ Sincronização concluída! ${totalAtualizados} registros atualizados.`);
      return { sucesso: true, registrosAtualizados: totalAtualizados };
    } catch (error) {
      console.error('❌ Erro ao sincronizar pontuacao_total:', error);
      throw error;
    }
  }
};

module.exports = usuarioService;
