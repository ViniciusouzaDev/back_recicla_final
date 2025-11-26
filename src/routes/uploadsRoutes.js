const express = require('express');
const multer = require('multer');
const path = require('path');
const {
  listarUploads,
  uploadArquivo,
  deletarUpload,
  atualizarUpload,
} = require('../controllers/uploadsController');

const router = express.Router();

// Configuração do multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}_${file.originalname}`);
  },
});
const upload = multer({ storage });

// Rotas
router.get('/list', listarUploads);               // Listar arquivos
router.post('/', upload.single('file'), uploadArquivo); // Upload de arquivo
router.delete('/:nome', deletarUpload);           // Deletar arquivo
router.put('/:nome', upload.single('file'), atualizarUpload); // Atualizar arquivo

module.exports = router;

/* ============================================================
   🔽 SWAGGER DOCS - Uploads
   ============================================================ */

/**
 * @swagger
 * tags:
 *   name: Uploads
 *   description: Rotas para envio, atualização, listagem e exclusão de arquivos
 */

/**
 * @swagger
 * /uploads/list:
 *   get:
 *     summary: Lista todos os arquivos enviados
 *     tags: [Uploads]
 *     responses:
 *       200:
 *         description: Lista de arquivos retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 *       500:
 *         description: Erro ao listar arquivos
 */

/**
 * @swagger
 * /uploads:
 *   post:
 *     summary: Faz upload de um arquivo
 *     description: Envia um arquivo para o servidor e o salva na pasta de uploads.
 *     tags: [Uploads]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Arquivo a ser enviado
 *     responses:
 *       201:
 *         description: Arquivo enviado com sucesso
 *       400:
 *         description: Nenhum arquivo foi enviado
 *       500:
 *         description: Erro ao salvar o arquivo
 */

/**
 * @swagger
 * /uploads/{nome}:
 *   delete:
 *     summary: Deleta um arquivo existente
 *     tags: [Uploads]
 *     parameters:
 *       - in: path
 *         name: nome
 *         required: true
 *         schema:
 *           type: string
 *         description: Nome do arquivo a ser deletado
 *     responses:
 *       200:
 *         description: Arquivo deletado com sucesso
 *       404:
 *         description: Arquivo não encontrado
 *       500:
 *         description: Erro ao deletar arquivo
 */

/**
 * @swagger
 * /uploads/{nome}:
 *   put:
 *     summary: Atualiza (substitui) um arquivo existente
 *     tags: [Uploads]
 *     parameters:
 *       - in: path
 *         name: nome
 *         required: true
 *         schema:
 *           type: string
 *         description: Nome do arquivo a ser atualizado
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Novo arquivo que substituirá o existente
 *     responses:
 *       200:
 *         description: Arquivo atualizado com sucesso
 *       404:
 *         description: Arquivo não encontrado
 *       500:
 *         description: Erro ao atualizar arquivo
 */