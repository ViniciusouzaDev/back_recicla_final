const express = require('express');
const pontuacaoController = require('../controllers/pontuacaoController');
const autenticarToken = require('../middleware/authMiddleware');
const { adicionarPontosColeta } = require('../controllers/coletaController');

// Middleware de autenticação admin
function adminOrJwt(req, res, next) {
  const pass = req.headers['x-admin-passphrase'] || req.query.passphrase;
  if (pass && process.env.ADMIN_PASSPHRASE && pass === process.env.ADMIN_PASSPHRASE) {
    return next();
  }
  return autenticarToken(req, res, next);
}

const router = express.Router();

// Rota de admin para adicionar pontos (alternativa que o frontend tenta)
router.post('/admin/adicionar', adminOrJwt, adicionarPontosColeta);

router.get('/ranking', autenticarToken, pontuacaoController.listarRanking);
router.post('/ranking/sincronizar', autenticarToken, pontuacaoController.sincronizarRanking);
router.get('/usuario/:usuario_id', autenticarToken, pontuacaoController.buscarPontuacoesPorUsuario);
router.get('/', autenticarToken, pontuacaoController.listarPontuacoes); // Pontuações do usuário autenticado
router.get('/:id', autenticarToken, pontuacaoController.buscarPontuacaoPorId);
router.post('/', autenticarToken, pontuacaoController.criarPontuacao);
router.put('/:id', autenticarToken, pontuacaoController.atualizarPontuacao);
router.delete('/:id', autenticarToken, pontuacaoController.deletarPontuacao);

module.exports = router;


/* ============================================================
   🔽 SWAGGER DOCS - Pontuação
   ============================================================ */

/**
 * @swagger
 * tags:
 *   name: Pontuacao
 *   description: Rotas para gerenciamento de pontuações dos usuários
 */

/**
 * @swagger
 * /pontuacao:
 *   get:
 *     summary: Lista todas as pontuações
 *     tags: [Pontuacao]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de pontuações retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   usuario_id:
 *                     type: integer
 *                   pontos:
 *                     type: number
 *                   motivo:
 *                     type: string
 *                   data:
 *                     type: string
 *                     format: date-time
 *       500:
 *         description: Erro ao listar pontuações
 */

/**
 * @swagger
 * /pontuacao/{id}:
 *   get:
 *     summary: Busca uma pontuação específica pelo ID
 *     tags: [Pontuacao]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da pontuação
 *     responses:
 *       200:
 *         description: Pontuação encontrada com sucesso
 *       404:
 *         description: Pontuação não encontrada
 *       500:
 *         description: Erro ao buscar pontuação
 */

/**
 * @swagger
 * /pontuacao:
 *   post:
 *     summary: Cria uma nova pontuação
 *     tags: [Pontuacao]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - usuario_id
 *               - pontos
 *               - motivo
 *             properties:
 *               usuario_id:
 *                 type: integer
 *               pontos:
 *                 type: number
 *               motivo:
 *                 type: string
 *     responses:
 *       201:
 *         description: Pontuação criada com sucesso
 *       400:
 *         description: Erro nos dados enviados
 *       500:
 *         description: Erro ao criar pontuação
 */

/**
 * @swagger
 * /pontuacao/{id}:
 *   put:
 *     summary: Atualiza uma pontuação existente
 *     tags: [Pontuacao]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da pontuação
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               pontos:
 *                 type: number
 *               motivo:
 *                 type: string
 *     responses:
 *       200:
 *         description: Pontuação atualizada com sucesso
 *       404:
 *         description: Pontuação não encontrada
 *       500:
 *         description: Erro ao atualizar pontuação
 */

/**
 * @swagger
 * /pontuacao/{id}:
 *   delete:
 *     summary: Deleta uma pontuação pelo ID
 *     tags: [Pontuacao]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da pontuação
 *     responses:
 *       200:
 *         description: Pontuação deletada com sucesso
 *       404:
 *         description: Pontuação não encontrada
 *       500:
 *         description: Erro ao deletar pontuação
 */

/**
 * @swagger
 * /pontuacao/usuario/{usuario_id}:
 *   get:
 *     summary: Retorna o histórico de pontuações de um usuário específico
 *     tags: [Pontuacao]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: usuario_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Histórico de pontuações retornado com sucesso
 *       404:
 *         description: Usuário não encontrado ou sem pontuações
 *       500:
 *         description: Erro ao buscar histórico de pontuações
 */