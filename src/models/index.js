const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    port: process.env.DB_PORT,
    logging: false,
  }
);

// ==================
// Importa modelos
// ==================
const Usuarios = require('./usuarios')(sequelize, DataTypes);
const RegistroPontuacao = require('./registro_pontuacao')(sequelize, DataTypes);
const Coleta = require('./coleta')(sequelize, DataTypes);
const Pontuacao = require('./pontuacao')(sequelize, DataTypes);
const Validacao = require('./validacao')(sequelize, DataTypes);
const Beneficio = require('./beneficio')(sequelize, DataTypes);
const EmpresaParceira = require('./empresa_parceira')(sequelize, DataTypes);
const Registro = require('./registro')(sequelize, DataTypes);
const Conquista = require('./conquista')(sequelize, DataTypes);
const TokenColeta = require('./token')(sequelize, DataTypes);
const Ranking = require('./ranking')(sequelize, DataTypes);


// ==================
// Associações
// ==================

// Usuário → Registro
Usuarios.hasMany(Registro, { foreignKey: 'usuario_id', as: 'registros' });
Registro.belongsTo(Usuarios, { foreignKey: 'usuario_id', as: 'usuario' });

// Usuário → RegistroPontuacao
Usuarios.hasMany(RegistroPontuacao, { foreignKey: 'usuario_id', as: 'registrosPontuacao' });
RegistroPontuacao.belongsTo(Usuarios, { foreignKey: 'usuario_id', as: 'usuario' });

// Usuário → Coleta (criador da coleta)
Usuarios.hasMany(Coleta, { foreignKey: 'usuario_id', as: 'coletas' });
Coleta.belongsTo(Usuarios, { foreignKey: 'usuario_id', as: 'usuario' });

// Usuário → Coleta (coletor que aceitou a coleta)
Usuarios.hasMany(Coleta, { foreignKey: 'coletor_id', as: 'coletasAceitas' });
Coleta.belongsTo(Usuarios, { foreignKey: 'coletor_id', as: 'coletor' });


// Usuário → Pontuacao
Usuarios.hasMany(Pontuacao, { foreignKey: 'usuario_id', as: 'pontuacoes' });
Pontuacao.belongsTo(Usuarios, { foreignKey: 'usuario_id', as: 'usuario' });

// Coleta → Pontuacao
Coleta.hasMany(Pontuacao, { foreignKey: 'coleta_id', as: 'pontuacoes' });
Pontuacao.belongsTo(Coleta, { foreignKey: 'coleta_id', as: 'coleta' });

// Coleta → Validacao
Coleta.hasOne(Validacao, { foreignKey: 'coleta_id', as: 'validacao' });
Validacao.belongsTo(Coleta, { foreignKey: 'coleta_id', as: 'coleta' });

// EmpresaParceira → Beneficio
EmpresaParceira.hasMany(Beneficio, { foreignKey: 'empresa_id', as: 'beneficios' });
Beneficio.belongsTo(EmpresaParceira, { foreignKey: 'empresa_id', as: 'empresa' });

// Usuário → Conquista
Usuarios.hasMany(Conquista, { foreignKey: 'usuario_id', as: 'conquistas' });
Conquista.belongsTo(Usuarios, { foreignKey: 'usuario_id', as: 'usuario' });

// TokenColeta
Coleta.hasOne(TokenColeta, { foreignKey: 'coleta_id', as: 'tokenColeta' });
TokenColeta.belongsTo(Coleta, { foreignKey: 'coleta_id', as: 'coleta' });

// Usuário → Ranking (um para um)
Usuarios.hasOne(Ranking, { foreignKey: 'usuario_id', as: 'ranking' });
Ranking.belongsTo(Usuarios, { foreignKey: 'usuario_id', as: 'usuario' });


// ==================
// Exporta tudo
// ==================
module.exports = {
  sequelize,
  Usuarios,
  RegistroPontuacao,
  Coleta,
  Pontuacao,
  Validacao,
  Beneficio,
  EmpresaParceira,
  Registro,
  Conquista, 
  TokenColeta,
  Ranking,
};
