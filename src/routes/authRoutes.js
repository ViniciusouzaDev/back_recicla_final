const express = require('express');
const { login } = require('../controllers/authController');

const router = express.Router();

router.post('/login', login); ///ok

module.exports = router;


/* ============================================================
   🔽 SWAGGER DOCS - Autenticação
   ============================================================ */

/**
 * @swagger
 * tags:
 *   name: Autenticacao
 *   description: Rotas de autenticação de usuários
 */

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Faz login do usuário e retorna um token JWT
 *     tags: [Autenticacao]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - senha
 *             properties:
 *               email:
 *                 type: string
 *               senha:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login realizado com sucesso, retorna token JWT
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Credenciais incorretas
 *       500:
 *         description: Erro interno no servidor
 */