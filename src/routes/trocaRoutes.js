const express = require('express');
const {
  listarTrocas,
  buscarTrocaPorId,
  criarTroca,
  atualizarTroca,
  deletarTroca,
} = require('../controllers/trocaController');

const autenticarToken = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', autenticarToken, listarTrocas);
router.get('/:id', autenticarToken, buscarTrocaPorId);
router.post('/', autenticarToken, criarTroca);
router.put('/:id', autenticarToken, atualizarTroca);
router.delete('/:id', autenticarToken, deletarTroca);

module.exports = router;

/**
 * @swagger
 * tags:
 *   name: Trocas
 *   description: Rotas de gerenciamento de trocas de recompensas
 */

/**
 * @swagger
 * /troca:
 *   get:
 *     summary: Lista todas as trocas realizadas
 *     tags: [Trocas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de trocas retornada com sucesso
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
 *                   recompensa:
 *                     type: string
 *                   pontos_gastos:
 *                     type: integer
 *                   data_troca:
 *                     type: string
 *                     format: date-time
 *       500:
 *         description: Erro ao listar trocas
 */

/**
 * @swagger
 * /troca/{id}:
 *   get:
 *     summary: Busca uma troca específica pelo ID
 *     tags: [Trocas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da troca
 *     responses:
 *       200:
 *         description: Troca encontrada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 usuario_id:
 *                   type: integer
 *                 recompensa:
 *                   type: string
 *                 pontos_gastos:
 *                   type: integer
 *                 data_troca:
 *                   type: string
 *                   format: date-time
 *       404:
 *         description: Troca não encontrada
 *       500:
 *         description: Erro ao buscar troca
 */

/**
 * @swagger
 * /troca:
 *   post:
 *     summary: Cria uma nova troca
 *     tags: [Trocas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               usuario_id:
 *                 type: integer
 *               recompensa:
 *                 type: string
 *               pontos_gastos:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Troca criada com sucesso
 *       400:
 *         description: Erro nos dados enviados
 *       500:
 *         description: Erro ao criar troca
 */

/**
 * @swagger
 * /troca/{id}:
 *   put:
 *     summary: Atualiza os dados de uma troca
 *     tags: [Trocas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da troca
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               recompensa:
 *                 type: string
 *               pontos_gastos:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Troca atualizada com sucesso
 *       404:
 *         description: Troca não encontrada
 *       500:
 *         description: Erro ao atualizar troca
 */

/**
 * @swagger
 * /troca/{id}:
 *   delete:
 *     summary: Deleta uma troca pelo ID
 *     tags: [Trocas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da troca
 *     responses:
 *       200:
 *         description: Troca deletada com sucesso
 *       404:
 *         description: Troca não encontrada
 *       500:
 *         description: Erro ao deletar troca
 */
