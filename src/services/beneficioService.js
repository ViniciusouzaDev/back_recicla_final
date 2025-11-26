const { Beneficio, EmpresaParceira } = require('../models');

class BeneficioService {
  async create(data) {
    return await Beneficio.create(data);
  }

  async findAll() {
    return await Beneficio.findAll({
      include: [{ model: EmpresaParceira, as: 'empresa' }]
    });
  }

  async findById(id) {
    return await Beneficio.findByPk(id, {
      include: [{ model: EmpresaParceira, as: 'empresa' }]
    });
  }

  async update(id, data) {
    await Beneficio.update(data, { where: { beneficio_id: id } });
    return await this.findById(id);
  }

  async delete(id) {
    return await Beneficio.destroy({ where: { beneficio_id: id } });
  }
}

module.exports = new BeneficioService();
