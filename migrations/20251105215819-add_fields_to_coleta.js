'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('coleta', 'arquivo_coleta', {
      type: Sequelize.STRING(255),
      allowNull: true,
    });

    await queryInterface.addColumn('coleta', 'status_coleta', {
      type: Sequelize.BOOLEAN,
      allowNull: true,
      defaultValue: true,
    });

    await queryInterface.addColumn('coleta', 'pontos_coleta', {
      type: Sequelize.INTEGER,
      allowNull: true,
      defaultValue: 0,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('coleta', 'arquivo_coleta');
    await queryInterface.removeColumn('coleta', 'status_coleta');
    await queryInterface.removeColumn('coleta', 'pontos_coleta');
  }
};
