const express = require('express');
const router = express.Router();
const beneficioController = require('../controllers/beneficioController');
const authMiddleware = require('../middleware/authMiddleware'); // middleware JWT

// GET público ou protegido
router.get('/', beneficioController.findAll); ///authMiddleware coloca novamente após subir para produção
router.get('/:id', authMiddleware, beneficioController.findById);

// ROTAS PROTEGIDAS - requer token JWT
router.post('/', beneficioController.create); // authMiddleware só em dev e colocar novamente após subir para produção
router.put('/:id', authMiddleware, beneficioController.update);
router.delete('/:id', authMiddleware, beneficioController.delete);

module.exports = router;

/* ============================================================
   🔽 SWAGGER DOCS - Benefícios
   ============================================================ */

/**
 * @swagger
 * tags:
 *   name: Beneficios
 *   description: Rotas para gerenciamento de benefícios disponíveis aos usuários
 */

/**
 * @swagger
 * /beneficio:
 *   get:
 *     summary: Lista todos os benefícios
 *     tags: [Beneficios]
 *     responses:
 *       200:
 *         description: Lista de benefícios retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   titulo:
 *                     type: string
 *                   descricao:
 *                     type: string
 *                   data_validade:
 *                     type: string
 *                     format: date-time
 *                   ativo:
 *                     type: boolean
 *       500:
 *         description: Erro ao listar benefícios
 */

/**
 * @swagger
 * /beneficio/{id}:
 *   get:
 *     summary: Busca um benefício específico pelo ID
 *     tags: [Beneficios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do benefício
 *     responses:
 *       200:
 *         description: Benefício encontrado com sucesso
 *       404:
 *         description: Benefício não encontrado
 *       500:
 *         description: Erro ao buscar benefício
 */

/**
 * @swagger
 * /beneficio:
 *   post:
 *     summary: Cria um novo benefício
 *     tags: [Beneficios]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - titulo
 *               - descricao
 *               - data_validade
 *             properties:
 *               titulo:
 *                 type: string
 *               descricao:
 *                 type: string
 *               data_validade:
 *                 type: string
 *                 format: date-time
 *               ativo:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Benefício criado com sucesso
 *       400:
 *         description: Dados inválidos
 *       500:
 *         description: Erro ao criar benefício
 */

/**
 * @swagger
 * /beneficio/{id}:
 *   put:
 *     summary: Atualiza um benefício existente
 *     tags: [Beneficios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do benefício
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *               descricao:
 *                 type: string
 *               data_validade:
 *                 type: string
 *                 format: date-time
 *               ativo:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Benefício atualizado com sucesso
 *       404:
 *         description: Benefício não encontrado
 *       500:
 *         description: Erro ao atualizar benefício
 */

/**
 * @swagger
 * /beneficio/{id}:
 *   delete:
 *     summary: Deleta um benefício pelo ID
 *     tags: [Beneficios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do benefício
 *     responses:
 *       200:
 *         description: Benefício deletado com sucesso
 *       404:
 *         description: Benefício não encontrado
 *       500:
 *         description: Erro ao deletar benefício
 */