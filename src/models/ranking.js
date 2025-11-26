const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('ranking', {
    ranking_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true, // Um registro por usuário
      references: {
        model: 'usuarios',
        key: 'usuario_id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    pontuacao_total: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    posicao: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    data_atualizacao: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    }
  }, {
    timestamps: false,
    tableName: 'ranking',
    indexes: [
      {
        fields: ['pontuacao_total'],
        name: 'idx_pontuacao_total'
      },
      {
        fields: ['posicao'],
        name: 'idx_posicao'
      }
    ]
  });
};







