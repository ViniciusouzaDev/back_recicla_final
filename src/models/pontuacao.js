const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('pontuacao', {
    pontuacao_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'usuarios',
        key: 'usuario_id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    coleta_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'coleta',
        key: 'coleta_id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    },
    pontos: {
      type: DataTypes.INTEGER(4),
      allowNull: false,
    },
    data_pontos: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    origem_pontos: {
      type: DataTypes.ENUM('registro', 'coleta', 'bonus'),
      allowNull: false,
    },
  }, {
    timestamps: false,
    tableName: 'pontuacao',
  });
};
