const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('registro', {
    registro_id: {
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

    descricao: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },

    localizacao: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true,
    },

    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true,
    },

    status: {
      type: DataTypes.ENUM('pendente', 'coletado', 'cancelado'),
      defaultValue: 'pendente',
    },

    data_registro: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },

    data_coleta: {
      type: DataTypes.DATE,
      allowNull: true,
    },

  }, {
    timestamps: false,
    tableName: 'registros',
  });
};
