const bcrypt = require('bcryptjs');

const hashSenha = async (senha) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(senha, salt);
};

const compararSenha = async (senhaRecebida, senhaHash) => {
  return await bcrypt.compare(senhaRecebida, senhaHash);
};

module.exports = { hashSenha, compararSenha };
