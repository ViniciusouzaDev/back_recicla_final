const express = require('express');
const cors = require('cors');

// Rotas
const coletaRoutes = require('./routes/coletaRoutes');
const usuariosRoutes = require('./routes/usuariosRoutes');
const registroRoutes = require('./routes/registroRoutes');
const trocaRoutes = require('./routes/trocaRoutes');
const registroPontuacaoRoutes = require('./routes/registroPontuacaoRoutes');
const authRoutes = require('./routes/authRoutes');
const validacaoRoutes = require('./routes/validacaoRoutes');
const pontuacaoRoutes = require('./routes/pontuacaoRoutes');
const uploadsRouter = require('./routes/uploadsRoutes');
const tokenRoutes = require('./routes/tokenRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Novas rotas
const empresaRoutes = require('./routes/empresaParceiraRoutes');
const beneficioRoutes = require('./routes/beneficioRoutes');
const conquistaRoutes = require('./routes/conquistaRoutes');

// Swagger
const setupSwagger = require('./swagger');

// Cria a aplicação
const app = express();

// Middlewares globais
app.use(cors());              // Permite CORS
app.use(express.json());       // Parse JSON

// Setup Swagger para documentação
setupSwagger(app);

// Rotas da API
app.use('/api/coleta', coletaRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/registro', registroRoutes);
app.use('/api/troca', trocaRoutes);
app.use('/api/registro-pontuacao', registroPontuacaoRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/empresas', empresaRoutes);
app.use('/api/beneficios', beneficioRoutes);
app.use('/api/validacao', validacaoRoutes);
app.use('/api/pontuacao', pontuacaoRoutes);
app.use('/api/uploads', uploadsRouter);
app.use('/api/tokens', tokenRoutes);
app.use('/api/token', tokenRoutes);
app.use('/tokens', tokenRoutes);
app.use('/token', tokenRoutes);

// Rotas de admin (várias alternativas para compatibilidade com frontend)
app.use('/admin', adminRoutes);
app.use('/api/admin', adminRoutes);

// Nova rota de conquistas
app.use('/api/conquistas', conquistaRoutes);

// Servir arquivos estáticos (ex: fotos)
app.use('/uploads', express.static('uploads'));

// Rota inicial - Tela de boas-vindas interativa
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>API Recicla3</title>
      <style>
        body { font-family: Arial, sans-serif; background-color: #f5f5f5; color: #333; margin: 0; padding: 0; }
        .container { max-width: 800px; margin: 50px auto; background: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 0 15px rgba(0,0,0,0.1); text-align: center; }
        h1 { color: #4CAF50; }
        a { display: inline-block; margin: 10px; text-decoration: none; color: #fff; background-color: #4CAF50; padding: 10px 20px; border-radius: 5px; transition: background 0.3s; }
        a:hover { background-color: #45a049; }
        ul { text-align: left; }
        button { padding: 8px 16px; margin: 5px; border: none; border-radius: 5px; background-color: #2196F3; color: #fff; cursor: pointer; }
        button:hover { background-color: #0b7dda; }
        pre { background: #eee; padding: 10px; border-radius: 5px; overflow-x: auto; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Bem-vindo à API Recicla3</h1>
        <p>Gerencie coletas, usuários, registros, pontuações e benefícios de forma simples!</p>

        <div>
          <a href="/api-docs" target="_blank">📚 Documentação Swagger</a>
          <a href="/uploads" target="_blank">🖼️ Ver arquivos enviados</a>
        </div>

        <h3>Principais rotas:</h3>
        <ul>
          <li><strong>/api/coleta</strong> - Gerenciamento de coletas</li>
          <li><strong>/api/usuarios</strong> - Gerenciamento de usuários</li>
          <li><strong>/api/registro</strong> - Registro de atividades</li>
          <li><strong>/api/troca</strong> - Gerenciamento de trocas</li>
          <li><strong>/api/registro-pontuacao</strong> - Pontuação dos usuários</li>
          <li><strong>/api/auth</strong> - Autenticação e login</li>
          <li><strong>/api/empresas</strong> - Empresas parceiras</li>
          <li><strong>/api/beneficios</strong> - Benefícios vinculados às empresas</li>
          <li><strong>/api/tokens</strong> - Gerenciamento de tokens de coleta</li>
        </ul>

        <h3>Teste rápido das rotas:</h3>
        <button onclick="fetchRoute('/api/coleta')">/api/coleta</button>
        <button onclick="fetchRoute('/api/usuarios')">/api/usuarios</button>
        <button onclick="fetchRoute('/api/registro')">/api/registro</button>
        <button onclick="fetchRoute('/api/troca')">/api/troca</button>
        <button onclick="fetchRoute('/api/registro-pontuacao')">/api/registro-pontuacao</button>
        <button onclick="fetchRoute('/api/auth')">/api/auth</button>
        <button onclick="fetchRoute('/api/empresas')">/api/empresas</button>
        <button onclick="fetchRoute('/api/beneficios')">/api/beneficios</button>
        <button onclick="fetchRoute('/api/tokens')">/api/tokens</button>

        <pre id="response"></pre>

        <p>🚀 API pronta para uso!</p>
      </div>

      <script>
        async function fetchRoute(route) {
          try {
            const res = await fetch(route);
            const data = await res.json();
            document.getElementById('response').textContent = JSON.stringify(data, null, 2);
          } catch (err) {
            document.getElementById('response').textContent = 'Erro: ' + err.message;
          }
        }
      </script>
    </body>
    </html>
  `);
});

// Função para normalizar porta
function normalizePort(val) {
  const port = parseInt(val, 10);
  if (isNaN(port)) return val;
  if (port >= 0) return port;
  return false;
}

const PORT = normalizePort(process.env.PORT || '3000');

// Inicia o servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log('------------------------------------');
  console.log(`🚀 Servidor iniciado com sucesso!`);
  console.log(`🌐 Acesse: http://localhost:${PORT}`);
  console.log(`📚 Documentação Swagger: http://localhost:${PORT}/api-docs`);
  console.log('------------------------------------');
});

// Tratamento de erros básicos
app.on('error', (err) => {
  console.error('❌ Erro ao iniciar servidor:', err);
});
