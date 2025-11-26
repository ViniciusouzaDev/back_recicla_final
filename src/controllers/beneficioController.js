const beneficioService = require('../services/beneficioService');

class BeneficioController {
  async create(req, res) {
    try {
      const beneficio = await beneficioService.create(req.body);
      res.status(201).json(beneficio);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async findAll(req, res) {
    try {
      const beneficios = await beneficioService.findAll();
      res.json(beneficios);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async findById(req, res) {
    try {
      const beneficio = await beneficioService.findById(req.params.id);
      if (!beneficio) return res.status(404).json({ error: 'Benefício não encontrado' });
      res.json(beneficio);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async update(req, res) {
    try {
      const beneficio = await beneficioService.update(req.params.id, req.body);
      res.json(beneficio);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async delete(req, res) {
    try {
      await beneficioService.delete(req.params.id);
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new BeneficioController();
