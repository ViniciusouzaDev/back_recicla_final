const { RegistroPontuacao } = require('../models');

const registroPontuacaoService = {
  // Lista todos os registros de pontuação
  async listar() {
    return await RegistroPontuacao.findAll();
  },

  // Lista registros de um usuário específico
  async listarPorUsuario(usuario_id) {
    return await RegistroPontuacao.findAll({
      where: { usuario_id: Number(usuario_id) }
    });
  },

  // Busca um registro pelo ID
  async buscarPorId(id) {
    return await RegistroPontuacao.findByPk(Number(id));
  },

  // Cria um novo registro (o hook afterCreate atualiza automaticamente a pontuacao_total)
  async criar(data) {
    const registro = await RegistroPontuacao.create(data);
    // O hook afterCreate já atualiza a pontuacao_total automaticamente
    return registro;
  },

  // Atualiza um registro existente
  async atualizar(id, data) {
    const registro = await RegistroPontuacao.findByPk(Number(id));
    if (!registro) return null;
    return await registro.update(data);
  },

  // Deleta um registro
  async deletar(id) {
    const registro = await RegistroPontuacao.findByPk(Number(id));
    if (!registro) return false;
    await registro.destroy();
    return true;
  }
};

module.exports = registroPontuacaoService;
