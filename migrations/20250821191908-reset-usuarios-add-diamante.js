'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Apagar todos os registros existentes
    await queryInterface.bulkDelete('usuarios', null, {});

    // Alterar a coluna ENUM para incluir 'diamante'
    await queryInterface.sequelize.query(`
      ALTER TABLE usuarios MODIFY COLUMN nivel_conta ENUM('bronze','prata','ouro','platina','diamante') NOT NULL DEFAULT 'bronze';
    `);
  },

  async down(queryInterface, Sequelize) {
    // Reverter a coluna para o ENUM original (sem 'diamante')
    await queryInterface.sequelize.query(`
      ALTER TABLE usuarios MODIFY COLUMN nivel_conta ENUM('bronze','prata','ouro','platina') NOT NULL DEFAULT 'bronze';
    `);
  }
};

