const jwt = require('jsonwebtoken');
const { Usuarios } = require('../models');
const { compararSenha } = require('../utils/authUtils');

const SECRET = process.env.JWT_SECRET;

async function loginService(email, senha) {
  if (!email || !senha) {
    throw { status: 400, message: 'Email e senha são obrigatórios' };
  }

  const usuario = await Usuarios.findOne({ where: { email } });
  if (!usuario) {
    throw { status: 401, message: 'Usuário ou senha inválidos' };
  }

  const senhaValida = await compararSenha(senha, usuario.senha);
  if (!senhaValida) {
    throw { status: 401, message: 'Usuário ou senha inválidos' };
  }

  const token = jwt.sign(
    { 
      usuario_id: usuario.usuario_id, 
      id: usuario.usuario_id, // compatibilidade
      email: usuario.email, 
      nome: usuario.nome,
      nivel_conta: usuario.nivel_conta 
    },
    SECRET,
    { expiresIn: '24h' } // Aumentado para 24h
  );

  return token;
}

module.exports = { loginService };
