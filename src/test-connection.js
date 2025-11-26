const { sequelize } = require('./models'); // ✅ pega só a instância

async function test() {
  try {
    await sequelize.authenticate();
    console.log('Banco conectado com sucesso!');
  } catch (error) {
    console.error('Erro ao conectar no banco:', error);
  } finally {
    await sequelize.close();
  }
}

test();


///node src/test-connection.js
