'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('coleta', 'status_analise_ia', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    });

    await queryInterface.addColumn('coleta', 'material_detectado', {
      type: Sequelize.STRING(100),
      allowNull: true,
    });

    await queryInterface.addColumn('coleta', 'confianca_ia', {
      type: Sequelize.FLOAT,
      allowNull: true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('coleta', 'status_analise_ia');
    await queryInterface.removeColumn('coleta', 'material_detectado');
    await queryInterface.removeColumn('coleta', 'confianca_ia');
  },
};
