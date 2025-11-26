// routes/conquistaRoutes.js
const express = require('express');
const router = express.Router();
const { conquistaController } = require('../controllers/conquistaController');
const autenticarToken = require('../middleware/authMiddleware');

// Listar conquistas do usuário autenticado
router.get('/me', autenticarToken, conquistaController.listarConquistas);
// Listar conquistas de um usuário específico (se necessário)
router.get('/:usuario_id', autenticarToken, conquistaController.listarConquistas);

// Criar conquista manualmente
router.post('/', autenticarToken, conquistaController.criarConquista);

// Gerar conquistas automáticas para o usuário autenticado
router.post('/gerar/me', autenticarToken, conquistaController.gerarConquistasPorPontos);
// Gerar conquistas automáticas para um usuário específico
router.post('/gerar/:usuario_id', autenticarToken, conquistaController.gerarConquistasPorPontos);

module.exports = router;


/* ============================================================
   🔽 SWAGGER DOCS - Conquistas
   ============================================================ */

/**
 * @swagger
 * tags:
 *   name: Conquistas
 *   description: Gerenciamento e geração de conquistas dos usuários
 */

/**
 * @swagger
 * /conquistas/{usuario_id}:
 *   get:
 *     summary: Lista todas as conquistas de um usuário
 *     tags: [Conquistas]
 *     parameters:
 *       - in: path
 *         name: usuario_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Lista de conquistas do usuário retornada com sucesso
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
 *                   titulo:
 *                     type: string
 *                   descricao:
 *                     type: string
 *                   pontos_necessarios:
 *                     type: integer
 *                   data_conquista:
 *                     type: string
 *                     format: date-time
 *       404:
 *         description: Nenhuma conquista encontrada para este usuário
 *       500:
 *         description: Erro ao buscar conquistas
 */

/**
 * @swagger
 * /conquistas:
 *   post:
 *     summary: Cria uma conquista manualmente
 *     tags: [Conquistas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - usuario_id
 *               - titulo
 *               - descricao
 *               - pontos_necessarios
 *             properties:
 *               usuario_id:
 *                 type: integer
 *               titulo:
 *                 type: string
 *               descricao:
 *                 type: string
 *               pontos_necessarios:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Conquista criada com sucesso
 *       400:
 *         description: Dados inválidos
 *       500:
 *         description: Erro ao criar conquista
 */

/**
 * @swagger
 * /conquistas/gerar/{usuario_id}:
 *   post:
 *     summary: Gera conquistas automaticamente com base nos pontos do usuário
 *     tags: [Conquistas]
 *     parameters:
 *       - in: path
 *         name: usuario_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Conquistas geradas ou atualizadas com sucesso
 *       404:
 *         description: Usuário não encontrado ou sem pontuação suficiente
 *       500:
 *         description: Erro ao gerar conquistas automaticamente
 */