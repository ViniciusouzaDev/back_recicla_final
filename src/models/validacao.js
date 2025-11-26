const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('validacao', {
    validacao_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    coleta_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'coleta',
        key: 'coleta_id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    resultado_ia: {
      type: DataTypes.ENUM('aprovado', 'reprovado'),
      allowNull: false,
    },
    confianca: {
      type: DataTypes.DECIMAL(5,2),
      allowNull: false,
    },
    quantidade_final: {
      type: DataTypes.INTEGER(4),
      allowNull: false,
    },
    data_validacao: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    hora_validacao: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    observacao: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
  }, {
    timestamps: false,
    tableName: 'validacao',
  });
};
