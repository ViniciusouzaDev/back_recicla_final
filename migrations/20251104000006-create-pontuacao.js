'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('pontuacao', {
      pontuacao_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      usuario_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'usuarios',
          key: 'usuario_id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      registro_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'registro_pontuacao',
          key: 'registro_id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      coleta_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'coleta',
          key: 'coleta_id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      pontos: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      data_pontos: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      origem_pontos: {
        type: Sequelize.ENUM('registro', 'coleta', 'bonus'),
        allowNull: false,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('pontuacao');
  }
};
