const { Registro } = require('../models'); // ✅ maiúsculo

const registroService = {
  async listarRegistros() {
    return await Registro.findAll();
  },

  async listarRegistrosPorUsuario(usuarioId) {
    return await Registro.findAll({
      where: {
        usuario_id: usuarioId
      },
      order: [['data_registro', 'DESC']]
    });
  },

  async buscarRegistroPorId(id) {
    return await Registro.findByPk(id);
  },

  async criarRegistro(data) {
    const novoRegistro = await Registro.create({
      usuario_id: data.usuario_id,
      descricao: data.descricao || null,
      localizacao: data.localizacao,
      latitude: data.latitude || null,
      longitude: data.longitude || null,
      status: data.status || 'pendente',
      data_registro: data.data_registro || new Date(),
      data_coleta: data.data_coleta || null,
    });
    return novoRegistro;
  },

  async atualizarRegistro(id, data) {
    const registroItem = await Registro.findByPk(id);
    if (!registroItem) return null;

    const atualizado = await registroItem.update({
      descricao: data.descricao ?? registroItem.descricao,
      localizacao: data.localizacao ?? registroItem.localizacao,
      latitude: data.latitude ?? registroItem.latitude,
      longitude: data.longitude ?? registroItem.longitude,
      status: data.status ?? registroItem.status,
      data_registro: data.data_registro ?? registroItem.data_registro,
      data_coleta: data.data_coleta ?? registroItem.data_coleta,
    });

    return atualizado;
  },

  async deletarRegistro(id) {
    const registroItem = await Registro.findByPk(id);
    if (!registroItem) return false;
    await registroItem.destroy();
    return true;
  },
};

module.exports = registroService;
