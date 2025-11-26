'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Apagar todos os registros
    await queryInterface.bulkDelete('usuarios', null, {});

    // Alterar coluna ENUM para incluir 'diamante'
    await queryInterface.sequelize.query(`
      ALTER TABLE usuarios MODIFY COLUMN nivel_conta ENUM('bronze','prata','ouro','platina','diamante') NOT NULL DEFAULT 'bronze';
    `);
  },

  async down(queryInterface, Sequelize) {
    // Reverte para ENUM antigo
    await queryInterface.sequelize.query(`
      ALTER TABLE usuarios MODIFY COLUMN nivel_conta ENUM('bronze','prata','ouro','platina') NOT NULL DEFAULT 'bronze';
    `);
  }
};
