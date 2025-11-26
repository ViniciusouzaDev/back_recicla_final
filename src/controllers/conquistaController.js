// controllers/conquistaController.js
const { conquistaService } = require('../services/conquistaService');

const conquistaController = {
  // Listar conquistas de um usuário
  async listarConquistas(req, res) {
    try {
      // Se não passar usuario_id, usa o usuário autenticado
      const usuario_id = req.params.usuario_id 
        ? parseInt(req.params.usuario_id) 
        : (req.usuario?.usuario_id || req.usuario?.id);
      
      if (!usuario_id) {
        return res.status(401).json({ 
          success: false,
          error: 'Usuário não autenticado' 
        });
      }

      const conquistas = await conquistaService.getConquistasByUsuario(usuario_id);
      return res.json({
        success: true,
        data: conquistas
      });
    } catch (error) {
      console.error('Erro ao listar conquistas:', error);
      return res.status(500).json({ 
        success: false,
        error: 'Erro interno do servidor' 
      });
    }
  },

  // Criar conquista manualmente
  async criarConquista(req, res) {
    try {
      const usuarioId = req.usuario?.usuario_id || req.usuario?.id;
      if (!usuarioId) {
        return res.status(401).json({ 
          success: false,
          error: 'Usuário não autenticado' 
        });
      }

      const { name, icon, color } = req.body;
      if (!name || !icon || !color) {
        return res.status(400).json({ 
          success: false,
          error: 'name, icon e color são obrigatórios' 
        });
      }

      // Usa o ID do usuário autenticado
      const novaConquista = await conquistaService.criarConquista({ 
        usuario_id: usuarioId, 
        name, 
        icon, 
        color 
      });
      return res.status(201).json({
        success: true,
        data: novaConquista
      });
    } catch (error) {
      console.error('Erro ao criar conquista:', error);
      return res.status(500).json({ 
        success: false,
        error: 'Erro interno do servidor' 
      });
    }
  },

  // Gerar conquistas automáticas baseado em pontos
  async gerarConquistasPorPontos(req, res) {
    try {
      // Se não passar usuario_id, usa o usuário autenticado
      const usuario_id = req.params.usuario_id 
        ? parseInt(req.params.usuario_id) 
        : (req.usuario?.usuario_id || req.usuario?.id);
      
      const { totalPontos } = req.body;

      if (!usuario_id) {
        return res.status(401).json({ 
          success: false,
          error: 'Usuário não autenticado' 
        });
      }

      if (totalPontos === undefined) {
        return res.status(400).json({ 
          success: false,
          error: 'totalPontos é obrigatório' 
        });
      }

      const conquistasGeradas = await conquistaService.gerarConquistasPorPontos(usuario_id, totalPontos);
      return res.json({
        success: true,
        data: conquistasGeradas
      });
    } catch (error) {
      console.error('Erro ao gerar conquistas:', error);
      return res.status(500).json({ 
        success: false,
        error: 'Erro interno do servidor' 
      });
    }
  },
};

module.exports = { conquistaController };
