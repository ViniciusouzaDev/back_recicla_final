const express = require('express');
const {
  listarColetas,
  listarColetasDisponiveis,
  listarColetasAceitas,
  buscarColetaPorId,
  buscarDetalhesColetaAdmin,
  adicionarPontosColeta,
  criarColeta,
  aceitarColeta,
  atualizarColeta,
  deletarColeta,
  upload,
  uploadColeta,
} = require('../controllers/coletaController');
const autenticarToken = require('../middleware/authMiddleware');
const tokenService = require('../services/tokenService');
function adminOrJwt(req, res, next) {
  const pass = req.headers['x-admin-passphrase'] || req.query.passphrase;
  if (pass && process.env.ADMIN_PASSPHRASE && pass === process.env.ADMIN_PASSPHRASE) {
    return next();
  }
  return autenticarToken(req, res, next);
}

const router = express.Router();

// 🔒 Todas as rotas estão protegidas por autenticação
router.get('/', autenticarToken, listarColetas); // Coletas do usuário autenticado
router.get('/disponiveis', autenticarToken, listarColetasDisponiveis); // Coletas pendentes
router.get('/aceitas', autenticarToken, listarColetasAceitas); // Coletas aceitas pelo usuário

// 🔐 Rotas de admin e tokens - devem vir antes de /:id para não serem capturadas
router.get('/tokens', adminOrJwt, async (req, res) => {
  try {
    const tokens = await tokenService.listarTokensPendentes();
    res.json(tokens);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/tokens/pendentes', adminOrJwt, async (req, res) => {
  try {
    const tokens = await tokenService.listarTokensPendentes();
    res.json(tokens);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/pontos/adicionar', adminOrJwt, adicionarPontosColeta); // Adicionar pontos (admin)

// Rota GET /coleta/:id - aceita admin ou JWT
router.get('/:id', adminOrJwt, async (req, res) => {
  // Se for admin (tem passphrase), retorna detalhes completos
  const isAdmin = req.headers['x-admin-passphrase'] || req.query.passphrase;
  if (isAdmin && process.env.ADMIN_PASSPHRASE && isAdmin === process.env.ADMIN_PASSPHRASE) {
    return buscarDetalhesColetaAdmin(req, res);
  }
  // Caso contrário, usa a função normal (requer JWT)
  return buscarColetaPorId(req, res);
});

router.post('/', autenticarToken, criarColeta);
router.post('/aceitar', autenticarToken, aceitarColeta);
router.put('/:id', autenticarToken, atualizarColeta);
router.delete('/:id', autenticarToken, deletarColeta);


router.post(
  '/upload-coleta',
  autenticarToken,
  upload.single('arquivo_coleta'),
  uploadColeta
);

module.exports = router;

/* ============================================================
   🔽 SWAGGER DOCS - Coletas
   ============================================================ */

/**
 * @swagger
 * tags:
 *   name: Coletas
 *   description: Rotas para gerenciamento de coletas de resíduos
 */

/**
 * @swagger
 * /coleta:
 *   get:
 *     summary: Lista todas as coletas
 *     tags: [Coletas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de coletas retornada com sucesso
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
 *                   endereco:
 *                     type: string
 *                   data_agendada:
 *                     type: string
 *                     format: date-time
 *                   status:
 *                     type: string
 *       500:
 *         description: Erro ao listar coletas
 */

/**
 * @swagger
 * /coleta/{id}:
 *   get:
 *     summary: Busca uma coleta específica pelo ID
 *     tags: [Coletas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da coleta
 *     responses:
 *       200:
 *         description: Coleta encontrada com sucesso
 *       404:
 *         description: Coleta não encontrada
 *       500:
 *         description: Erro ao buscar coleta
 */

/**
 * @swagger
 * /coleta:
 *   post:
 *     summary: Cria uma nova coleta
 *     tags: [Coletas]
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
 *               - endereco
 *               - data_agendada
 *             properties:
 *               usuario_id:
 *                 type: integer
 *               endereco:
 *                 type: string
 *               data_agendada:
 *                 type: string
 *                 format: date-time
 *               status:
 *                 type: string
 *     responses:
 *       201:
 *         description: Coleta criada com sucesso
 *       400:
 *         description: Dados inválidos
 *       500:
 *         description: Erro ao criar coleta
 */

/**
 * @swagger
 * /coleta/{id}:
 *   put:
 *     summary: Atualiza uma coleta existente
 *     tags: [Coletas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da coleta
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               endereco:
 *                 type: string
 *               data_agendada:
 *                 type: string
 *                 format: date-time
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Coleta atualizada com sucesso
 *       404:
 *         description: Coleta não encontrada
 *       500:
 *         description: Erro ao atualizar coleta
 */

/**
 * @swagger
 * /coleta/{id}:
 *   delete:
 *     summary: Deleta uma coleta pelo ID
 *     tags: [Coletas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da coleta
 *     responses:
 *       200:
 *         description: Coleta deletada com sucesso
 *       404:
 *         description: Coleta não encontrada
 *       500:
 *         description: Erro ao deletar coleta
 */

/**
 * @swagger
 * /coleta/upload-coleta:
 *   post:
 *     summary: Faz upload de foto da coleta
 *     tags: [Coletas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               foto:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Foto da coleta enviada com sucesso
 *       400:
 *         description: Erro no upload da foto
 *       500:
 *         description: Erro ao processar upload
 */