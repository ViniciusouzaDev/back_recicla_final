// src/services/tokenService.js
const { TokenColeta, Coleta } = require("../models");

function gerarCodigo() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

module.exports = {
  async gerarToken(coletaId) {
    const coleta = await Coleta.findByPk(coletaId);

    if (!coleta) throw new Error("Coleta não encontrada");
    // Aceita coletas com status 'aceita' ou 'em_andamento'
    if (coleta.status !== "aceita" && coleta.status !== "em_andamento") {
      throw new Error("Coleta ainda não foi aceita");
    }

    const token = gerarCodigo();

    const novoToken = await TokenColeta.create({
      coleta_id: coletaId,
      token,
    });

    return {
      coletaId,
      token,
    };
  },

  async listarTokensPendentes() {
    const tokens = await TokenColeta.findAll({
      order: [["criado_em", "DESC"]],
      raw: true,
    });

    // log para debug (pode remover depois)
    console.log("TOKENS PUROS:", tokens);

    return tokens.map(t => ({
      id: t.id,
      coleta_id: t.coleta_id,
      token: t.token,
      criado_em: t.criado_em
    }));
  },

  async validarToken(coletaId, tokenDigitado) {
    const token = await TokenColeta.findOne({
      where: {
        coleta_id: coletaId,
        token: tokenDigitado,
      }
    });

    if (!token) {
      return { success: false, message: "Token inválido ou já usado" };
    }

    return { success: true };
  }
};
