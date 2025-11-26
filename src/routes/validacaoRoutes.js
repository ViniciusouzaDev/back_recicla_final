const express = require('express');
const multer = require('multer');
const path = require('path');
const validacaoController = require('../controllers/validacaoController');

const router = express.Router();

// Configuração do Multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // pasta onde as imagens serão salvas
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });


// Rotas
router.post('/', upload.single('imagem'), validacaoController.criarValidacao);
router.get('/', validacaoController.listarValidacoes);
router.get('/:id', validacaoController.buscarValidacaoPorId);

module.exports = router;


/* ============================================================
   🔽 SWAGGER DOCS - Validação
   ============================================================ */

/**
 * @swagger
 * tags:
 *   name: Validação
 *   description: Rotas relacionadas ao envio e gerenciamento de validações de reciclagem
 */

/**
 * @swagger
 * /validacao:
 *   post:
 *     summary: Cria uma nova validação
 *     description: Envia uma imagem e os dados relacionados para criar uma validação no sistema.
 *     tags: [Validação]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               imagem:
 *                 type: string
 *                 format: binary
 *                 description: Imagem para validação
 *               usuario_id:
 *                 type: integer
 *                 description: ID do usuário que enviou a validação
 *               descricao:
 *                 type: string
 *                 description: Descrição opcional sobre o material
 *     responses:
 *       201:
 *         description: Validação criada com sucesso
 *       400:
 *         description: Erro nos dados enviados
 *       500:
 *         description: Erro interno do servidor
 */

/**
 * @swagger
 * /validacao:
 *   get:
 *     summary: Lista todas as validações
 *     description: Retorna uma lista com todas as validações cadastradas no sistema.
 *     tags: [Validação]
 *     responses:
 *       200:
 *         description: Lista de validações retornada com sucesso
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
 *                   imagem:
 *                     type: string
 *                   descricao:
 *                     type: string
 *                   criado_em:
 *                     type: string
 *                     format: date-time
 *       500:
 *         description: Erro ao buscar validações
 */

/**
 * @swagger
 * /validacao/{id}:
 *   get:
 *     summary: Busca uma validação pelo ID
 *     description: Retorna uma validação específica de acordo com o ID fornecido.
 *     tags: [Validação]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da validação
 *     responses:
 *       200:
 *         description: Validação encontrada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 usuario_id:
 *                   type: integer
 *                 imagem:
 *                   type: string
 *                 descricao:
 *                   type: string
 *                 criado_em:
 *                   type: string
 *                   format: date-time
 *       404:
 *         description: Validação não encontrada
 *       500:
 *         description: Erro ao buscar validação
 */
