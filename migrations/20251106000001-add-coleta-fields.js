'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Adiciona campo status (string) para controlar estado da coleta
    await queryInterface.addColumn('coleta', 'status', {
      type: Sequelize.ENUM('pendente', 'aceita', 'em_andamento', 'finalizada', 'cancelada'),
      allowNull: true,
      defaultValue: 'pendente',
    });

    // Adiciona campo titulo
    await queryInterface.addColumn('coleta', 'titulo', {
      type: Sequelize.STRING(255),
      allowNull: true,
    });

    // Adiciona campo descricao
    await queryInterface.addColumn('coleta', 'descricao', {
      type: Sequelize.TEXT,
      allowNull: true,
    });

    // Adiciona campo latitude
    await queryInterface.addColumn('coleta', 'latitude', {
      type: Sequelize.DECIMAL(10, 8),
      allowNull: true,
    });

    // Adiciona campo longitude
    await queryInterface.addColumn('coleta', 'longitude', {
      type: Sequelize.DECIMAL(11, 8),
      allowNull: true,
    });

    // Adiciona campo coletor_id (quem aceitou a coleta)
    await queryInterface.addColumn('coleta', 'coletor_id', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: 'usuarios',
        key: 'usuario_id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('coleta', 'status');
    await queryInterface.removeColumn('coleta', 'titulo');
    await queryInterface.removeColumn('coleta', 'descricao');
    await queryInterface.removeColumn('coleta', 'latitude');
    await queryInterface.removeColumn('coleta', 'longitude');
    await queryInterface.removeColumn('coleta', 'coletor_id');
  }
};














