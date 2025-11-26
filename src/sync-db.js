const mysql = require('mysql2/promise');
const { Sequelize } = require('sequelize');
require('dotenv').config();

// Conexão Sequelize
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    port: process.env.DB_PORT,
  }
);


// Importando modelos
const Usuarios = require('./models/usuarios')(sequelize);
const Registro = require('./models/registro')(sequelize);
const Coleta = require('./models/coleta')(sequelize);
const Pontuacao = require('./models/pontuacao')(sequelize);
const Validacao = require('./models/validacao')(sequelize);
const Beneficio = require('./models/beneficio')(sequelize);
const EmpresaParceira = require('./models/empresa_parceira')(sequelize);


// Associações
Usuarios.hasMany(Registro, { foreignKey: 'usuario_id' });
Registro.belongsTo(Usuarios, { foreignKey: 'usuario_id' });

Usuarios.hasMany(Coleta, { foreignKey: 'usuario_id' });
Coleta.belongsTo(Usuarios, { foreignKey: 'usuario_id' });

Usuarios.hasMany(Pontuacao, { foreignKey: 'usuario_id' });
Pontuacao.belongsTo(Usuarios, { foreignKey: 'usuario_id' });

Registro.hasMany(Pontuacao, { foreignKey: 'registro_id' });
Pontuacao.belongsTo(Registro, { foreignKey: 'registro_id' });

Coleta.hasMany(Pontuacao, { foreignKey: 'coleta_id' });
Pontuacao.belongsTo(Coleta, { foreignKey: 'coleta_id' });

Coleta.hasOne(Validacao, { foreignKey: 'coleta_id' });
Validacao.belongsTo(Coleta, { foreignKey: 'coleta_id' });

EmpresaParceira.hasMany(Beneficio, { foreignKey: 'empresa_id' });
Beneficio.belongsTo(EmpresaParceira, { foreignKey: 'empresa_id' });

// Função para criar o banco se não existir
async function ensureDatabaseExists() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
  });
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``);
  await connection.end();
}

// Função para sincronizar todas as tabelas
async function syncDatabase() {
  try {
    await ensureDatabaseExists();

    // Desabilita checagem de FK temporariamente
    await sequelize.query('SET FOREIGN_KEY_CHECKS = 0');

    // Sincroniza todas as tabelas
    await sequelize.sync({ force: true });

    // Reativa checagem de FK
    await sequelize.query('SET FOREIGN_KEY_CHECKS = 1');

    console.log('✅ Banco de dados e tabelas criados com sucesso!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao sincronizar as tabelas:', error);
    process.exit(1);
  }
}

// Executa
syncDatabase();
