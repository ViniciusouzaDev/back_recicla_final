const empresaService = require('../services/empresaParceiraService');

class EmpresaParceiraController {
  async create(req, res) {
    try {
      const empresa = await empresaService.create(req.body);
      res.status(201).json(empresa);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async findAll(req, res) {
    try {
      const empresas = await empresaService.findAll();
      res.json(empresas);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async findById(req, res) {
    try {
      const empresa = await empresaService.findById(req.params.id);
      if (!empresa) {
        return res.status(404).json({ error: 'Empresa não encontrada' });
      }
      res.json(empresa);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async update(req, res) {
    try {
      const empresa = await empresaService.update(req.params.id, req.body);
      if (!empresa) {
        return res.status(404).json({ error: 'Empresa não encontrada' });
      }
      res.json(empresa);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async delete(req, res) {
    try {
      const empresa = await empresaService.delete(req.params.id);
      if (!empresa) {
        return res.status(404).json({ error: 'Empresa não encontrada' });
      }
      res.json({ message: 'Empresa removida com sucesso', empresa });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new EmpresaParceiraController();
