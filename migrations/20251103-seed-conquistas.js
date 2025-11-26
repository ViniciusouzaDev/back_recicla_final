'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert('conquistas', [
      {
        usuario_id: 24,
        name: 'Primeira Reciclagem',
        icon: '♻️',
        color: '#00FF84',
        created_at: new Date(),
      },
      {
        usuario_id: 24,
        name: '5 Itens Reciclados',
        icon: '🏆',
        color: '#FFD600',
        created_at: new Date(),
      },
      {
        usuario_id: 24,
        name: '10 Itens Reciclados',
        icon: '🌟',
        color: '#00C853',
        created_at: new Date(),
      },
      {
        usuario_id: 24,
        name: 'Mês Sustentável',
        icon: '💚',
        color: '#00E676',
        created_at: new Date(),
      },
      {
        usuario_id: 24,
        name: 'Reciclador Expert',
        icon: '🏅',
        color: '#FF5722',
        created_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete('conquistas', { usuario_id: 24 }, {});
  },
};
