const { troca } = require('../models');

const trocaService = {
  async listar() {
    return await troca.findAll();
  },

  async buscarPorId(id) {
    return await troca.findByPk(id);
  },

  async criar(data) {
    return await troca.create(data);
  },

  async atualizar(id, data) {
    const trocaItem = await troca.findByPk(id);
    if (!trocaItem) return null;
    return await trocaItem.update(data);
  },

  async deletar(id) {
    const trocaItem = await troca.findByPk(id);
    if (!trocaItem) return false;
    await trocaItem.destroy();
    return true;
  }
};

module.exports = trocaService;
