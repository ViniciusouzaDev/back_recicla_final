const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('troca', {
    troca_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    descricao: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    data: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  }, {
    timestamps: false,
    tableName: 'troca',
  });
};
