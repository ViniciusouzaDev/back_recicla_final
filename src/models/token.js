const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const Token = sequelize.define("Token", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    coleta_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    token: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    criado_em: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },


  }, {
    tableName: "tokens",
    timestamps: false,
  });

  return Token;
};
