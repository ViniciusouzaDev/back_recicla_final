const express = require('express');
const {
  listarUsuarios,
  buscarUsuarioPorId,
  buscarMeuPerfil,
  criarUsuario,
  atualizarUsuario,
  deletarUsuario,
 // buscarPontuacao,
  buscarProgresso,
  buscarConquistas,
  buscarHistorico,
  sincronizarPontuacaoTotal
} = require('../controllers/usuariosController');

const autenticarToken = require('../middleware/authMiddleware');

const router = express.Router();

// Rotas padrão CRUD
router.get('/', listarUsuarios); // autenticarToken pode ser adicionado depois em produção
router.get('/me', autenticarToken, buscarMeuPerfil); // Perfil do usuário autenticado
router.post('/', criarUsuario);

// 🔹 Rota para sincronizar pontuacao_total (deve vir antes de /:id para não ser capturada)
router.post('/sincronizar-pontuacao', autenticarToken, sincronizarPontuacaoTotal);

// 🔹 Novas rotas para frontend (devem vir antes de /:id)
//router.get('/:id/pontuacao', autenticarToken, buscarPontuacao);
router.get('/:id/progresso', autenticarToken, buscarProgresso);
router.get('/:id/conquistas', autenticarToken, buscarConquistas);
router.get('/:id/historico', autenticarToken, buscarHistorico);

// Rotas com :id devem vir por último
router.get('/:id', autenticarToken, buscarUsuarioPorId);
router.put('/:id', autenticarToken, atualizarUsuario);
router.delete('/:id', autenticarToken, deletarUsuario);

module.exports = router;

/* ============================================================
   🔽 SWAGGER DOCS - Usuários
   ============================================================ */

/**
 * @swagger
 * tags:
 *   name: Usuários
 *   description: Rotas para gerenciamento e dados do usuário
 */

/**
 * @swagger
 * /usuarios:
 *   get:
 *     summary: Lista todos os usuários
 *     tags: [Usuários]
 *     responses:
 *       200:
 *         description: Lista de usuários retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   nome:
 *                     type: string
 *                   email:
 *                     type: string
 *       500:
 *         description: Erro ao listar usuários
 */

/**
 * @swagger
 * /usuarios/{id}:
 *   get:
 *     summary: Busca um usuário pelo ID
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Usuário encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 nome:
 *                   type: string
 *                 email:
 *                   type: string
 *       404:
 *         description: Usuário não encontrado
 *       500:
 *         description: Erro ao buscar usuário
 */

/**
 * @swagger
 * /usuarios:
 *   post:
 *     summary: Cria um novo usuário
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               email:
 *                 type: string
 *               senha:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso
 *       400:
 *         description: Erro nos dados enviados
 *       500:
 *         description: Erro ao criar usuário
 */

/**
 * @swagger
 * /usuarios/{id}:
 *   put:
 *     summary: Atualiza um usuário pelo ID
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Usuário atualizado com sucesso
 *       404:
 *         description: Usuário não encontrado
 *       500:
 *         description: Erro ao atualizar usuário
 */

/**
 * @swagger
 * /usuarios/{id}:
 *   delete:
 *     summary: Deleta um usuário pelo ID
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Usuário deletado com sucesso
 *       404:
 *         description: Usuário não encontrado
 *       500:
 *         description: Erro ao deletar usuário
 */

/**
 * @swagger
 * /usuarios/{id}/progresso:
 *   get:
 *     summary: Retorna o progresso do usuário
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Progresso do usuário retornado com sucesso
 *       404:
 *         description: Usuário não encontrado
 *       500:
 *         description: Erro ao buscar progresso
 */

/**
 * @swagger
 * /usuarios/{id}/conquistas:
 *   get:
 *     summary: Retorna as conquistas do usuário
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Lista de conquistas retornada com sucesso
 *       404:
 *         description: Usuário não encontrado
 *       500:
 *         description: Erro ao buscar conquistas
 */

/**
 * @swagger
 * /usuarios/{id}/historico:
 *   get:
 *     summary: Retorna o histórico de pontuação do usuário
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Histórico retornado com sucesso
 *       404:
 *         description: Usuário não encontrado
 *       500:
 *         description: Erro ao buscar histórico
 */





















/*const express = require('express');
const {
  listarUsuarios,
  buscarUsuarioPorId,
  criarUsuario,
  atualizarUsuario,
  deletarUsuario,
} = require('../controllers/usuariosController');

const autenticarToken = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', listarUsuarios); ///  autenticarToken, colocar após produção
router.get('/:id', autenticarToken, buscarUsuarioPorId);
router.post('/', criarUsuario); 
router.put('/:id', autenticarToken, atualizarUsuario);
router.delete('/:id', autenticarToken, deletarUsuario);

module.exports = router;*/

