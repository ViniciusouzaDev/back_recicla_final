const express = require('express');
const {
  listarRegistroPontuacao,
  buscarRegistroPontuacaoPorId,
  criarRegistroPontuacao,
  atualizarRegistroPontuacao,
  deletarRegistroPontuacao,
  listarConquistasPorUsuario,
} = require('../controllers/registroPontuacaoController');

const autenticarToken = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', autenticarToken, listarRegistroPontuacao);
router.get('/:id', autenticarToken, buscarRegistroPontuacaoPorId);
router.post('/', autenticarToken, criarRegistroPontuacao);
router.put('/:id', autenticarToken, atualizarRegistroPontuacao);
router.delete('/:id', autenticarToken, deletarRegistroPontuacao);

// Rota de conquistas do usuário
router.get('/:id/conquistas',autenticarToken, listarConquistasPorUsuario);

module.exports = router;

/* ============================================================
   🔽 SWAGGER DOCS - Registro de Pontuação
   ============================================================ */

/**
 * @swagger
 * tags:
 *   name: RegistroPontuacao
 *   description: Rotas para gerenciamento de pontuação e conquistas dos usuários
 */

/**
 * @swagger
 * /registroPontuacao:
 *   get:
 *     summary: Lista todos os registros de pontuação
 *     tags: [RegistroPontuacao]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de registros de pontuação retornada com sucesso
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
 *         description: Erro ao listar registros de pontuação
 */

/**
 * @swagger
 * /registroPontuacao/{id}:
 *   get:
 *     summary: Busca um registro de pontuação específico pelo ID
 *     tags: [RegistroPontuacao]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do registro de pontuação
 *     responses:
 *       200:
 *         description: Registro encontrado com sucesso
 *       404:
 *         description: Registro não encontrado
 *       500:
 *         description: Erro ao buscar registro
 */

/**
 * @swagger
 * /registroPontuacao:
 *   post:
 *     summary: Cria um novo registro de pontuação
 *     tags: [RegistroPontuacao]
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
 *         description: Registro de pontuação criado com sucesso
 *       400:
 *         description: Erro nos dados enviados
 *       500:
 *         description: Erro ao criar registro
 */

/**
 * @swagger
 * /registroPontuacao/{id}:
 *   put:
 *     summary: Atualiza um registro de pontuação existente
 *     tags: [RegistroPontuacao]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do registro de pontuação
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
 *         description: Registro atualizado com sucesso
 *       404:
 *         description: Registro não encontrado
 *       500:
 *         description: Erro ao atualizar registro
 */

/**
 * @swagger
 * /registroPontuacao/{id}:
 *   delete:
 *     summary: Deleta um registro de pontuação pelo ID
 *     tags: [RegistroPontuacao]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do registro de pontuação
 *     responses:
 *       200:
 *         description: Registro deletado com sucesso
 *       404:
 *         description: Registro não encontrado
 *       500:
 *         description: Erro ao deletar registro
 */

/**
 * @swagger
 * /registroPontuacao/{id}/conquistas:
 *   get:
 *     summary: Lista as conquistas de um usuário específico
 *     tags: [RegistroPontuacao]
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
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   conquista:
 *                     type: string
 *                   pontos_necessarios:
 *                     type: number
 *                   data_conquista:
 *                     type: string
 *                     format: date-time
 *       404:
 *         description: Usuário não possui conquistas
 *       500:
 *         description: Erro ao buscar conquistas
 */