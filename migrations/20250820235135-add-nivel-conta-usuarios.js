'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('usuarios', 'nivel_conta', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: 'usuario',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('usuarios', 'nivel_conta');
  }
};
