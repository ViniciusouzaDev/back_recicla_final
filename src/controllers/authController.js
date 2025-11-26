const { loginService } = require('../services/authService');

const login = async (req, res) => {
  const { email, senha } = req.body;

  try {
    const token = await loginService(email, senha);
    res.json({ token });
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message || 'Erro interno' });
  }
};

module.exports = { login };
