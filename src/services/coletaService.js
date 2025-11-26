const { Coleta, Usuarios } = require('../models');
const { Op } = require('sequelize');
const { execFile } = require('child_process');
const path = require('path');


const coletaService = {
  async listarColetas() {
    return await Coleta.findAll({
      include: [{ 
        model: Usuarios, 
        as: 'usuario',
        attributes: ['usuario_id', 'nome', 'email'] 
      }],
      order: [['data_coleta', 'DESC']],
    });
  },

  async listarColetasPorUsuario(usuarioId) {
    const usuarioIdNum = parseInt(usuarioId, 10);
    
    if (isNaN(usuarioIdNum)) {
      console.error('❌ ID de usuário inválido:', usuarioId);
      return [];
    }
    
    // Retorna coletas criadas pelo usuário OU coletas finalizadas pelo coletor
    return await Coleta.findAll({
      where: {
        [Op.or]: [
          { usuario_id: usuarioIdNum }, // Coletas criadas pelo usuário
          { 
            coletor_id: usuarioIdNum, 
            status: 'finalizada' // Coletas finalizadas pelo coletor
          }
        ]
      },
      include: [{ 
        model: Usuarios, 
        as: 'usuario',
        attributes: ['usuario_id', 'nome', 'email'],
        required: false
      }],
      order: [['data_coleta', 'DESC']],
    });
  },

  async listarColetasAceitasPorUsuario(usuarioId) {
    try {
      // Garante que o usuarioId seja um número
      const usuarioIdNum = parseInt(usuarioId, 10);
      
      if (isNaN(usuarioIdNum)) {
        console.error('❌ ID de usuário inválido:', usuarioId);
        return [];
      }
      
      console.log(`🔍 Buscando coletas com coletor_id=${usuarioIdNum} e status IN ('aceita', 'em_andamento')`);
      
      const coletas = await Coleta.findAll({
        where: {
          coletor_id: usuarioIdNum, // Busca coletas aceitas pelo coletor (não pelo criador)
          status: {
            [Op.in]: ['aceita', 'em_andamento'] // Coletas aceitas ou em andamento
          }
        },
        include: [{ 
          model: Usuarios, 
          as: 'usuario',
          attributes: ['usuario_id', 'nome', 'email'],
          required: false // LEFT JOIN - não falha se não houver usuário
        }],
        order: [['data_coleta', 'DESC']],
        raw: false
      });
      
      console.log(`✅ Query executada com sucesso. Encontradas ${coletas.length} coletas.`);
      return coletas;
    } catch (error) {
      console.error('❌ Erro em listarColetasAceitasPorUsuario:', error);
      console.error('Erro completo:', {
        message: error.message,
        name: error.name,
        sql: error.sql,
        original: error.original
      });
      
      // Se o erro for sobre campo coletor_id não existir, retorna array vazio
      if (error.message && (error.message.includes('coletor_id') || error.message.includes('Unknown column'))) {
        console.warn('⚠️ Campo coletor_id não existe no banco ou erro de SQL. Retornando array vazio.');
        return [];
      }
      
      // Se for erro de relacionamento, tenta sem o include
      if (error.message && error.message.includes('usuario')) {
        console.warn('⚠️ Erro no relacionamento usuario. Tentando sem include...');
        try {
          const coletas = await Coleta.findAll({
            where: {
              coletor_id: parseInt(usuarioId, 10),
              status: {
                [Op.in]: ['aceita', 'em_andamento']
              }
            },
            order: [['data_coleta', 'DESC']],
            raw: false
          });
          return coletas;
        } catch (retryError) {
          console.error('❌ Erro também sem include:', retryError);
          return [];
        }
      }
      
      throw error;
    }
  },

  async buscarColetaPorId(id) {
    return await Coleta.findByPk(id, {
      include: [{ 
        model: Usuarios, 
        as: 'usuario',
        attributes: ['usuario_id', 'nome', 'email'] 
      }],
    });
  },

  // Buscar detalhes completos da coleta para admin (inclui token e coletor)
  async buscarDetalhesColetaAdmin(coletaId) {
    const { TokenColeta } = require('../models');
    const coletaIdNum = parseInt(coletaId, 10);
    
    const coleta = await Coleta.findByPk(coletaIdNum, {
      include: [
        { 
          model: Usuarios, 
          as: 'usuario',
          attributes: ['usuario_id', 'nome', 'email'] 
        },
        {
          model: Usuarios,
          as: 'coletor',
          attributes: ['usuario_id', 'nome', 'email'],
          required: false
        }
      ],
    });

    if (!coleta) {
      throw new Error('Coleta não encontrada');
    }

    // Busca o token associado à coleta
    const tokenColeta = await TokenColeta.findOne({
      where: { coleta_id: coletaIdNum }
    });

    const coletaJson = coleta.toJSON ? coleta.toJSON() : coleta;

    return {
      id: coletaJson.coleta_id,
      coleta_id: coletaJson.coleta_id,
      token: tokenColeta ? tokenColeta.token : null,
      usuario_id: coletaJson.usuario_id,
      usuario: coletaJson.usuario ? {
        id: coletaJson.usuario.usuario_id,
        nome: coletaJson.usuario.nome,
        email: coletaJson.usuario.email
      } : null,
      coletor_id: coletaJson.coletor_id,
      coletor: coletaJson.coletor ? {
        id: coletaJson.coletor.usuario_id,
        nome: coletaJson.coletor.nome,
        email: coletaJson.coletor.email
      } : null,
      status: coletaJson.status,
      tipo_residuo: coletaJson.tipo_residuo,
      local_coleta: coletaJson.local_coleta,
      arquivo_coleta: coletaJson.arquivo_coleta,
      data_coleta: coletaJson.data_coleta,
      hora_coleta: coletaJson.hora_coleta,
      latitude: coletaJson.latitude,
      longitude: coletaJson.longitude,
      pontos_coleta: coletaJson.pontos_coleta
    };
  },

  // Adicionar pontos à coleta (atualiza pontos_coleta)
  async adicionarPontosColeta(coletaId, pontosUsuario, pontosColetor) {
    const coletaIdNum = parseInt(coletaId, 10);
    
    if (isNaN(coletaIdNum)) {
      throw new Error('ID de coleta inválido');
    }

    if (pontosUsuario !== undefined && (isNaN(pontosUsuario) || pontosUsuario < 0)) {
      throw new Error('Pontos do usuário devem ser um número válido >= 0');
    }

    if (pontosColetor !== undefined && (isNaN(pontosColetor) || pontosColetor < 0)) {
      throw new Error('Pontos do coletor devem ser um número válido >= 0');
    }

    const coleta = await Coleta.findByPk(coletaIdNum);
    if (!coleta) {
      throw new Error('Coleta não encontrada');
    }

    // Atualiza os pontos da coleta (campo pontos_coleta)
    // Soma os pontos do usuário e do coletor
    const pontosTotais = (pontosUsuario || 0) + (pontosColetor || 0);
    
    await coleta.update({
      pontos_coleta: pontosTotais
    });

    // Se houver pontos do usuário, cria registro de pontuação
    // O hook afterCreate do modelo atualiza automaticamente a pontuacao_total
    if (pontosUsuario && pontosUsuario > 0 && coleta.usuario_id) {
      const { RegistroPontuacao } = require('../models');
      try {
        const registroUsuario = await RegistroPontuacao.create({
          usuario_id: coleta.usuario_id,
          pontos: pontosUsuario,
          data_registro: new Date()
        });
        console.log(`✅ Registro de pontuação criado para usuário ${coleta.usuario_id}: ${pontosUsuario} pontos`);
        console.log(`📊 Pontuação total atualizada automaticamente: ${registroUsuario.pontuacao_total || 0} pontos`);
      } catch (error) {
        console.error('⚠️ Erro ao criar registro de pontuação do usuário:', error);
        // Não falha a operação se o registro de pontuação falhar
      }
    }

    // Se houver pontos do coletor, cria registro de pontuação
    // O hook afterCreate do modelo atualiza automaticamente a pontuacao_total
    if (pontosColetor && pontosColetor > 0 && coleta.coletor_id) {
      const { RegistroPontuacao } = require('../models');
      try {
        const registroColetor = await RegistroPontuacao.create({
          usuario_id: coleta.coletor_id,
          pontos: pontosColetor,
          data_registro: new Date()
        });
        console.log(`✅ Registro de pontuação criado para coletor ${coleta.coletor_id}: ${pontosColetor} pontos`);
        console.log(`📊 Pontuação total atualizada automaticamente: ${registroColetor.pontuacao_total || 0} pontos`);
      } catch (error) {
        console.error('⚠️ Erro ao criar registro de pontuação do coletor:', error);
        // Não falha a operação se o registro de pontuação falhar
      }
    }

    return await Coleta.findByPk(coletaIdNum, {
      include: [
        { 
          model: Usuarios, 
          as: 'usuario',
          attributes: ['usuario_id', 'nome', 'email'] 
        },
        {
          model: Usuarios,
          as: 'coletor',
          attributes: ['usuario_id', 'nome', 'email'],
          required: false
        }
      ],
    });
  },

  async listarColetasDisponiveis() {
    return await Coleta.findAll({
      where: {
        status: 'pendente'
      },
      include: [{ 
        model: Usuarios, 
        as: 'usuario',
        attributes: ['usuario_id', 'nome', 'email'] 
      }],
      order: [['data_coleta', 'DESC']],
    });
  },

  async criarColeta(data) {
    // Garante que status seja 'pendente' se não fornecido
    if (!data.status) {
      data.status = 'pendente';
    }
    return await Coleta.create(data);
  },

  async aceitarColeta(coletaId, coletorId) {
    try {
      // Garante que os IDs sejam números
      const coletaIdNum = parseInt(coletaId, 10);
      const coletorIdNum = parseInt(coletorId, 10);
      
      if (isNaN(coletaIdNum) || isNaN(coletorIdNum)) {
        throw new Error('IDs inválidos');
      }
      
      const coleta = await Coleta.findByPk(coletaIdNum);
      if (!coleta) {
        throw new Error('Coleta não encontrada');
      }

      if (coleta.status !== 'pendente') {
        throw new Error('Coleta não está disponível para aceitação');
      }

      // Atualiza a coleta - salva o coletor_id e muda status para 'em_andamento'
      try {
        await coleta.update({
          status: 'em_andamento', // Status para coletas em andamento
          coletor_id: coletorIdNum // Salva quem aceitou a coleta
        });
      } catch (updateError) {
        // Se o erro for sobre coletor_id não existir, tenta apenas atualizar o status
        if (updateError.message && updateError.message.includes('coletor_id')) {
          console.warn('⚠️ Campo coletor_id não existe. Atualizando apenas status.');
          await coleta.update({
            status: 'em_andamento'
          });
        } else {
          throw updateError;
        }
      }

      const tokenGerado = Math.floor(100000 + Math.random() * 900000).toString(); // 6 dígitos

      const { TokenColeta } = require("../models");

      await TokenColeta.create({
        coleta_id: coletaIdNum,
        token: tokenGerado,
        usado: false,
      });

      console.log("🔐 Token gerado para a coleta:", tokenGerado);

      // Recarrega com relacionamentos
      return await Coleta.findByPk(coletaIdNum, {
        include: [{ 
          model: Usuarios, 
          as: 'usuario',
          attributes: ['usuario_id', 'nome', 'email'] 
        }],
      });
    } catch (error) {
      console.error('❌ Erro em aceitarColeta:', error);
      throw error;
    }
  },

  async atualizarColeta(id, data) {
    const coleta = await Coleta.findByPk(id);
    if (!coleta) return null;
    return await coleta.update(data);
  },

  async deletarColeta(id) {
    const coleta = await Coleta.findByPk(id);
    if (!coleta) return false;
    await coleta.destroy();
    return true;
  },

  async uploadColeta(dados) {
    if (!dados.usuario_id) throw { status: 400, message: 'Usuário inválido' };
    if (!dados.arquivo_coleta) throw { status: 400, message: 'Arquivo de coleta é obrigatório' };

    console.log("📌 Dados recebidos no serviço:", dados);

    // Criação da coleta sem IA
    const novaColeta = await Coleta.create({
      usuario_id: dados.usuario_id,
      local_coleta: dados.local_coleta,
      data_coleta: dados.data_coleta,
      hora_coleta: dados.hora_coleta,
      arquivo_coleta: dados.arquivo_coleta,
      tipo_residuo: dados.tipo_residuo,
      latitude: dados.latitude,
      longitude: dados.longitude,
      status: 'pendente'
    });

    console.log("✅ Coleta salva no banco:", novaColeta);

    return {
      sucesso: true,
      mensagem: 'Upload concluído com sucesso',
      coleta: novaColeta
    };
  }
};

module.exports = coletaService;