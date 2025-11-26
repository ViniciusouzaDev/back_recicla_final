// src/routes/tokenRoutes.js
const express = require("express");
const router = express.Router();
const tokenService = require("../services/tokenService");
const autenticarToken = require("../middleware/authMiddleware");

function adminOrJwt(req, res, next) {
  const pass = req.headers["x-admin-passphrase"] || req.query.passphrase;
  if (pass && process.env.ADMIN_PASSPHRASE && pass === process.env.ADMIN_PASSPHRASE) {
    return next();
  }
  return autenticarToken(req, res, next);
}

router.get("/", adminOrJwt, async (req, res) => {
  try {
    const tokens = await tokenService.listarTokensPendentes();
    // padroniza resposta como objeto contendo array (opcional)
    return res.json({ tokens });
  } catch (error) {
    console.error("Erro em GET /tokens:", error);
    return res.status(500).json({ message: error.message });
  }
});

router.get("/pendentes", adminOrJwt, async (req, res) => {
  try {
    const tokens = await tokenService.listarTokensPendentes();
    return res.json({ tokens });
  } catch (error) {
    console.error("Erro em GET /tokens/pendentes:", error);
    return res.status(500).json({ message: error.message });
  }
});

router.post("/gerar", adminOrJwt, async (req, res) => {
  try {
    const { coletaId } = req.body;
    if (!coletaId) return res.status(400).json({ message: "coletaId é obrigatório" });

    const result = await tokenService.gerarToken(coletaId);
    return res.json(result);
  } catch (error) {
    console.error("Erro em POST /tokens/gerar:", error);
    return res.status(400).json({ message: error.message });
  }
});

router.post("/validar", adminOrJwt, async (req, res) => {
  try {
    const { coletaId, token } = req.body;
    if (!coletaId || !token) return res.status(400).json({ message: "coletaId e token são obrigatórios" });

    const result = await tokenService.validarToken(coletaId, token);
    return res.json(result);
  } catch (error) {
    console.error("Erro em POST /tokens/validar:", error);
    return res.status(400).json({ message: error.message });
  }
});

module.exports = router;
