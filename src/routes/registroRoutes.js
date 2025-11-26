const express = require('express');
const {
  listarRegistros,
  buscarRegistroPorId,
  criarRegistro,
  atualizarRegistro,
  deletarRegistro,
} = require('../controllers/registroController');

const autenticarToken = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', autenticarToken, listarRegistros); // Registros do usuário autenticado
router.get('/:id', autenticarToken, buscarRegistroPorId);
router.post('/', autenticarToken, criarRegistro);
router.put('/:id', autenticarToken, atualizarRegistro);
router.delete('/:id', autenticarToken, deletarRegistro);

module.exports = router;


/* ============================================================
   🔽 SWAGGER DOCS - Registros
   ============================================================ */

/**
 * @swagger
 * tags:
 *   name: Registros
 *   description: Rotas para gerenciamento de registros de reciclagem ou pontuação
 */

/**
 * @swagger
 * /registro:
 *   get:
 *     summary: Lista todos os registros
 *     tags: [Registros]
 *     responses:
 *       200:
 *         description: Lista de registros retornada com sucesso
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
 *                   tipo_material:
 *                     type: string
 *                   quantidade:
 *                     type: number
 *                   pontos:
 *                     type: integer
 *                   data_registro:
 *                     type: string
 *                     format: date-time
 *       500:
 *         description: Erro ao listar registros
 */

/**
 * @swagger
 * /registro/{id}:
 *   get:
 *     summary: Busca um registro específico pelo ID
 *     tags: [Registros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do registro
 *     responses:
 *       200:
 *         description: Registro encontrado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 usuario_id:
 *                   type: integer
 *                 tipo_material:
 *                   type: string
 *                 quantidade:
 *                   type: number
 *                 pontos:
 *                   type: integer
 *                 data_registro:
 *                   type: string
 *                   format: date-time
 *       404:
 *         description: Registro não encontrado
 *       500:
 *         description: Erro ao buscar registro
 */

/**
 * @swagger
 * /registro:
 *   post:
 *     summary: Cria um novo registro
 *     tags: [Registros]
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
 *               - tipo_material
 *               - quantidade
 *             properties:
 *               usuario_id:
 *                 type: integer
 *               tipo_material:
 *                 type: string
 *               quantidade:
 *                 type: number
 *               pontos:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Registro criado com sucesso
 *       400:
 *         description: Erro nos dados enviados
 *       500:
 *         description: Erro ao criar registro
 */

/**
 * @swagger
 * /registro/{id}:
 *   put:
 *     summary: Atualiza um registro existente
 *     tags: [Registros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do registro
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               tipo_material:
 *                 type: string
 *               quantidade:
 *                 type: number
 *               pontos:
 *                 type: integer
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
 * /registro/{id}:
 *   delete:
 *     summary: Deleta um registro pelo ID
 *     tags: [Registros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do registro
 *     responses:
 *       200:
 *         description: Registro deletado com sucesso
 *       404:
 *         description: Registro não encontrado
 *       500:
 *         description: Erro ao deletar registro
 */