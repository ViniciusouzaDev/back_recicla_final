const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('beneficio', {
    beneficio_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nome_beneficio: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    descricao: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    pontos_necessarios: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    empresa_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'empresa_parceira',   // nome da tabela
        key: 'empresa_id',           // chave primária correta
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
  }, {
    timestamps: false,
    tableName: 'beneficio',
  });
};
