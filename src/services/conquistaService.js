// services/conquistaService.js
const { Conquista } = require('../models');

const conquistaService = {
  // Buscar conquistas de um usuário
  async getConquistasByUsuario(usuario_id) {
    try {
      const conquistas = await Conquista.findAll({
        where: { usuario_id },
        order: [['id', 'ASC']], // ordem crescente pelo id
      });
      return conquistas;
    } catch (error) {
      console.error('Erro ao buscar conquistas:', error);
      throw error;
    }
  },

  // Criar nova conquista
  async criarConquista({ usuario_id, name, icon, color }) {
    try {
      const novaConquista = await Conquista.create({
        usuario_id,
        name,
        icon,
        color,
      });
      return novaConquista;
    } catch (error) {
      console.error('Erro ao criar conquista:', error);
      throw error;
    }
  },

  // Criar conquistas automáticas baseado em pontos
  async gerarConquistasPorPontos(usuario_id, totalPontos) {
    const conquistasPossiveis = [
      { name: 'Primeira Reciclagem', icon: '♻️', color: '#00FF84', pontosNecessarios: 10 },
      { name: '5 Itens Reciclados', icon: '🏆', color: '#FFD600', pontosNecessarios: 50 },
      { name: '10 Itens Reciclados', icon: '🌟', color: '#00C853', pontosNecessarios: 100 },
      { name: 'Mês Sustentável', icon: '💚', color: '#00E676', pontosNecessarios: 200 },
      { name: 'Reciclador Expert', icon: '🏅', color: '#FF5722', pontosNecessarios: 500 },
    ];

    const conquistasCriadas = [];

    for (const conquista of conquistasPossiveis) {
      if (totalPontos >= conquista.pontosNecessarios) {
        // verifica se já existe para não duplicar
        const existe = await Conquista.findOne({
          where: { usuario_id, name: conquista.name },
        });
        if (!existe) {
          const nova = await Conquista.create({
            usuario_id,
            name: conquista.name,
            icon: conquista.icon,
            color: conquista.color,
          });
          conquistasCriadas.push(nova);
        }
      }
    }

    return conquistasCriadas;
  },
};

module.exports = { conquistaService };
