const { EmpresaParceira, Beneficio } = require('../models');

class EmpresaParceiraService {
  async create(data) {
    return await EmpresaParceira.create(data);
  }

  async findAll() {
    return await EmpresaParceira.findAll({
      include: [{ model: Beneficio, as: 'beneficios' }],
    });
  }

  async findById(id) {
    return await EmpresaParceira.findByPk(id, {
      include: [{ model: Beneficio, as: 'beneficios' }],
    });
  }

  async update(id, data) {
    const empresa = await this.findById(id);
    if (!empresa) return null;

    await empresa.update(data);
    return empresa;
  }

  async delete(id) {
    const empresa = await this.findById(id);
    if (!empresa) return null;

    await empresa.destroy();
    return empresa; // retorna a empresa removida, útil pro controller dar feedback
  }
}

module.exports = new EmpresaParceiraService();
