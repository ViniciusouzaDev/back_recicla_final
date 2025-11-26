const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('usuarios', {
    usuario_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nome: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    cpf: {
      type: DataTypes.STRING(11),
      allowNull: true,
      unique: true,
    },
    email: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    telefone: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    endereco: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    senha: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    status: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    nivel_conta: {
      type: DataTypes.ENUM('bronze', 'prata', 'ouro', 'platina', 'diamante'), 
      defaultValue: 'bronze',
    },
  }, {
    timestamps: false,
    tableName: 'usuarios',
  });
};
