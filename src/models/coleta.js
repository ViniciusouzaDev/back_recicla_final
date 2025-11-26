const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('coleta', {
    coleta_id: {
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
    tipo_residuo: {
      type: DataTypes.STRING(12),
      allowNull: true,
    },
    local_coleta: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    arquivo_coleta: {  // renomeado para bater com service/controller
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    data_coleta: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    hora_coleta: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('pendente', 'aceita', 'em_andamento', 'finalizada', 'cancelada'),
      allowNull: true,
      defaultValue: 'pendente',
    },
    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true,
    },
    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true,
    },
    pontos_coleta: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
    },
    coletor_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'usuarios',
        key: 'usuario_id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    },
    
  }, {
    timestamps: false,
    tableName: 'coleta',
  });
};
