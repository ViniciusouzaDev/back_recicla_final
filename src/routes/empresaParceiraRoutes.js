const express = require('express');
const router = express.Router();
const empresaController = require('../controllers/empresaParceiraController');
const authMiddleware = require('../middleware/authMiddleware'); // middleware JWT

// CRUD Empresa Parceira

// GET público (ou pode proteger se quiser)
router.get('/', empresaController.findAll); ///authMiddleware coloca novamente após subir para produção
router.get('/:id', authMiddleware, empresaController.findById);

// ROTAS PROTEGIDAS - requer token JWT
router.post('/', empresaController.create);
router.put('/:id', authMiddleware, empresaController.update);
router.delete('/:id', authMiddleware, empresaController.delete);

module.exports = router;

/* ============================================================
   🔽 SWAGGER DOCS - Empresa Parceira
   ============================================================ */

/**
 * @swagger
 * tags:
 *   name: EmpresaParceira
 *   description: Rotas para gerenciamento de empresas parceiras
 */

/**
 * @swagger
 * /empresaParceira:
 *   get:
 *     summary: Lista todas as empresas parceiras
 *     tags: [EmpresaParceira]
 *     responses:
 *       200:
 *         description: Lista de empresas parceiras retornada com sucesso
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
 *                   cnpj:
 *                     type: string
 *                   endereco:
 *                     type: string
 *                   email:
 *                     type: string
 *                   telefone:
 *                     type: string
 *                   data_cadastro:
 *                     type: string
 *                     format: date-time
 *       500:
 *         description: Erro ao listar empresas parceiras
 */

/**
 * @swagger
 * /empresaParceira/{id}:
 *   get:
 *     summary: Busca uma empresa parceira específica pelo ID
 *     tags: [EmpresaParceira]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da empresa parceira
 *     responses:
 *       200:
 *         description: Empresa parceira encontrada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 nome:
 *                   type: string
 *                 cnpj:
 *                   type: string
 *                 endereco:
 *                   type: string
 *                 email:
 *                   type: string
 *                 telefone:
 *                   type: string
 *                 data_cadastro:
 *                   type: string
 *                   format: date-time
 *       404:
 *         description: Empresa não encontrada
 *       500:
 *         description: Erro ao buscar empresa
 */

/**
 * @swagger
 * /empresaParceira:
 *   post:
 *     summary: Cria uma nova empresa parceira
 *     tags: [EmpresaParceira]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - cnpj
 *               - endereco
 *               - email
 *             properties:
 *               nome:
 *                 type: string
 *               cnpj:
 *                 type: string
 *               endereco:
 *                 type: string
 *               email:
 *                 type: string
 *               telefone:
 *                 type: string
 *     responses:
 *       201:
 *         description: Empresa criada com sucesso
 *       400:
 *         description: Erro nos dados enviados
 *       500:
 *         description: Erro ao criar empresa
 */

/**
 * @swagger
 * /empresaParceira/{id}:
 *   put:
 *     summary: Atualiza uma empresa parceira existente
 *     tags: [EmpresaParceira]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da empresa parceira
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               endereco:
 *                 type: string
 *               email:
 *                 type: string
 *               telefone:
 *                 type: string
 *     responses:
 *       200:
 *         description: Empresa atualizada com sucesso
 *       404:
 *         description: Empresa não encontrada
 *       500:
 *         description: Erro ao atualizar empresa
 */

/**
 * @swagger
 * /empresaParceira/{id}:
 *   delete:
 *     summary: Deleta uma empresa parceira pelo ID
 *     tags: [EmpresaParceira]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da empresa parceira
 *     responses:
 *       200:
 *         description: Empresa deletada com sucesso
 *       404:
 *         description: Empresa não encontrada
 *       500:
 *         description: Erro ao deletar empresa
 */