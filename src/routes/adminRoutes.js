const express = require('express');
const router = express.Router();
const { adicionarPontosColeta } = require('../controllers/coletaController');

// Middleware de autenticação admin
function adminOrJwt(req, res, next) {
  const pass = req.headers['x-admin-passphrase'] || req.query.passphrase;
  if (pass && process.env.ADMIN_PASSPHRASE && pass === process.env.ADMIN_PASSPHRASE) {
    return next();
  }
  return res.status(401).json({ error: 'Acesso negado. Passphrase de admin necessária.' });
}

// Rotas para adicionar pontos (várias alternativas para compatibilidade com frontend)
router.post('/pontos/adicionar', adminOrJwt, adicionarPontosColeta);
router.post('/adicionar-pontos', adminOrJwt, adicionarPontosColeta);

module.exports = router;








