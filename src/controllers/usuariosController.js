const usuarioService = require('../services/usuarioService');
const jwt = require('jsonwebtoken');
const { ValidationError, UniqueConstraintError } = require('sequelize');

// Listar todos os usuários
const listarUsuarios = async (req, res) => {
  try {
    const usuarios = await usuarioService.listarUsuarios();
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Buscar usuário por ID
const buscarUsuarioPorId = async (req, res) => {
  try {
    const usuario = await usuarioService.buscarUsuarioPorId(req.params.id);
    if (!usuario) return res.status(404).json({ error: 'Usuário não encontrado' });
    res.json(usuario);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔹 Buscar perfil do usuário autenticado
const buscarMeuPerfil = async (req, res) => {
  try {
    const usuarioId = req.user?.usuario_id || req.user?.id || req.usuario?.usuario_id || req.usuario?.id;
    if (!usuarioId) {
      return res.status(401).json({ 
        success: false,
        error: 'Usuário não autenticado' 
      });
    }

    const usuario = await usuarioService.buscarUsuarioPorId(usuarioId);
    if (!usuario) {
      return res.status(404).json({ 
        success: false,
        error: 'Usuário não encontrado' 
      });
    }

    // Calcula a pontuação total do usuário
    const pontuacaoTotal = await usuarioService.calcularProgresso(usuarioId);
    
    // Busca o histórico de pontuação
    const historico = await usuarioService.buscarHistorico(usuarioId);

    // Remove a senha antes de retornar
    const { senha, ...usuarioSemSenha } = usuario.toJSON ? usuario.toJSON() : usuario;
    
    // Adiciona pontuação total e histórico ao perfil
    const perfilCompleto = {
      ...usuarioSemSenha,
      pontuacao_total: pontuacaoTotal || 0,
      historico_pontuacao: historico || []
    };
    
    res.json({
      success: true,
      data: perfilCompleto
    });
  } catch (error) {
    console.error('❌ Erro ao buscar perfil:', error);
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
};

// Criar usuário
const criarUsuario = async (req, res) => {
  try {
    const { email, cpf } = req.body;

    // Evitar duplicidade
    const usuarioExistente = await usuarioService.buscarPorEmailOuCpf(email, cpf);
    if (usuarioExistente) {
      return res.status(400).json({
        error: `Usuário com este ${usuarioExistente.email === email ? 'e-mail' : 'CPF'} já existe`
      });
    }

    const novoUsuario = await usuarioService.criarUsuario(req.body);

    await usuarioService.atualizarNivelPorPontuacao(novoUsuario.usuario_id);
    const usuarioAtualizado = await usuarioService.buscarUsuarioPorId(novoUsuario.usuario_id);

    res.status(201).json({
      message: 'Usuário criado com sucesso',
      usuario: {
        id: usuarioAtualizado.usuario_id,
        nome: usuarioAtualizado.nome,
        email: usuarioAtualizado.email,
        nivel_conta: usuarioAtualizado.nivel_conta
      }
    });
  } catch (error) {
    if (error instanceof ValidationError) {
      const mensagens = error.errors.map(e => e.message);
      return res.status(400).json({ error: mensagens });
    }
    if (error instanceof UniqueConstraintError) {
      const mensagens = error.errors.map(e => `${e.path} já existe`);
      return res.status(400).json({ error: mensagens });
    }
    res.status(500).json({ error: error.message });
  }
};

// Atualizar usuário
const atualizarUsuario = async (req, res) => {
  try {
    const atualizado = await usuarioService.atualizarUsuario(req.params.id, req.body);
    if (!atualizado) return res.status(404).json({ error: 'Usuário não encontrado' });

    await usuarioService.atualizarNivelPorPontuacao(atualizado.usuario_id);
    const usuarioAtualizado = await usuarioService.buscarUsuarioPorId(atualizado.usuario_id);

    res.json({
      message: 'Usuário atualizado com sucesso',
      usuario: {
        id: usuarioAtualizado.usuario_id,
        nome: usuarioAtualizado.nome,
        email: usuarioAtualizado.email,
        nivel_conta: usuarioAtualizado.nivel_conta
      }
    });
  } catch (error) {
    if (error instanceof ValidationError) {
      const mensagens = error.errors.map(e => e.message);
      return res.status(400).json({ error: mensagens });
    }
    if (error instanceof UniqueConstraintError) {
      const mensagens = error.errors.map(e => `${e.path} já existe`);
      return res.status(400).json({ error: mensagens });
    }
    res.status(500).json({ error: error.message });
  }
};

// Deletar usuário
const deletarUsuario = async (req, res) => {
  try {
    const deletado = await usuarioService.deletarUsuario(req.params.id);
    if (!deletado) return res.status(404).json({ error: 'Usuário não encontrado' });
    res.json({ message: 'Usuário deletado com sucesso' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Login
const login = async (req, res) => {
  const { email, senha } = req.body;
  try {
    const usuario = await usuarioService.login(email, senha);
    if (!usuario) {
      return res.status(401).json({ error: 'Email ou senha inválidos' });
    }

    const token = jwt.sign(
      { 
        usuario_id: usuario.usuario_id,
        id: usuario.usuario_id, // compatibilidade
        email: usuario.email, 
        nome: usuario.nome,
        nivel_conta: usuario.nivel_conta 
      },
      process.env.JWT_SECRET || 'seusegredoaqui',
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login realizado com sucesso',
      token
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔹 NOVO: Buscar progresso do usuário
const buscarProgresso = async (req, res) => {
  try {
    const progresso = await usuarioService.calcularProgresso(req.params.id);
    res.json({ progresso });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔹 NOVO: Buscar conquistas do usuário
const buscarConquistas = async (req, res) => {
  try {
    const conquistas = await usuarioService.buscarConquistas(req.params.id);
    res.json(conquistas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔹 NOVO: Buscar histórico de pontuação
const buscarHistorico = async (req, res) => {
  try {
    const usuarioId = req.params.id || req.user?.usuario_id || req.user?.id || req.usuario?.usuario_id || req.usuario?.id;
    if (!usuarioId) {
      return res.status(401).json({ 
        success: false,
        error: 'ID do usuário não fornecido' 
      });
    }

    const historico = await usuarioService.buscarHistorico(usuarioId);
    
    res.json({
      success: true,
      data: historico || []
    });
  } catch (error) {
    console.error('❌ Erro ao buscar histórico:', error);
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
};

// 🔹 NOVO: Sincronizar pontuacao_total para todos os registros
const sincronizarPontuacaoTotal = async (req, res) => {
  try {
    const resultado = await usuarioService.sincronizarPontuacaoTotal();
    res.json({
      success: true,
      message: 'Pontuação total sincronizada com sucesso',
      ...resultado
    });
  } catch (error) {
    console.error('❌ Erro ao sincronizar pontuacao_total:', error);
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
};

module.exports = {
  listarUsuarios,
  buscarUsuarioPorId,
  buscarMeuPerfil,
  criarUsuario,
  atualizarUsuario,
  deletarUsuario,
  login,
  buscarProgresso,
  buscarConquistas,
  buscarHistorico,
  sincronizarPontuacaoTotal
};
