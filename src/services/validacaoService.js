const { validacao, coleta } = require('../models');
const { execFile } = require('child_process');
const path = require('path');
const tokenService = require('./tokenService');

// Função que chama o script Python e retorna o resultado JSON
async function processarIA(imagemUrl) {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(__dirname, '../scripts/run_yolo.py');

    execFile('python', [scriptPath, imagemUrl], (error, stdout, stderr) => {
      if (error) return reject(error);
      if (stderr) console.error(stderr);

      // O script gera um JSON com sufixo _resultado.json
      const resultadoPath = imagemUrl.replace(/\.(jpg|png|jpeg)$/i, '_resultado.json');
      try {
        const resultado = require(resultadoPath);
        resolve({
          resultado_ia: resultado.total_reciclaveis > 0 ? 'aprovado' : 'reprovado',
          confianca: 100, // ou calcular média de confianca do JSON
          quantidade_final: resultado.total_reciclaveis
        });
      } catch (err) {
        reject(err);
      }
    });
  });
}

const validacaoService = {
  async criarValidacao(coletaId, imagemUrl, observacao = null) {
    // Buscar a coleta
    const coletaItem = await coleta.findByPk(coletaId);
    if (!coletaItem) throw new Error('Coleta não encontrada');

    // Processar imagem com a IA
    const resultadoIA = await processarIA(imagemUrl);

    // Criar registro de validação
    const novaValidacao = await validacao.create({
      coleta_id: coletaId,
      resultado_ia: resultadoIA.resultado_ia,
      confianca: resultadoIA.confianca,
      quantidade_final: resultadoIA.quantidade_final,
      data_validacao: new Date(),
      hora_validacao: new Date().toLocaleTimeString('pt-BR', { hour12: false }),
      observacao
    });

    // Se a coleta foi aprovada, gerar token automaticamente
    let tokenGerado = null;
    if (resultadoIA.resultado_ia === 'aprovado') {
      try {
        // Converte coletaId para string (o tokenService espera string)
        const tokenCriado = await tokenService.criarToken(String(coletaId));
        tokenGerado = {
          token: tokenCriado.token,
          coletaId: tokenCriado.coletaId
        };
        console.log('✅ Token gerado automaticamente para coleta aprovada:', tokenGerado);
      } catch (error) {
        console.error('❌ Erro ao gerar token automaticamente:', error);
        // Não interrompe o fluxo se falhar a geração do token
      }
    }

    // Retorna a validação com o token (se gerado)
    const validacaoRetorno = novaValidacao.toJSON ? novaValidacao.toJSON() : novaValidacao;
    return {
      ...validacaoRetorno,
      token: tokenGerado
    };
  },

  async listarValidacoes() {
    return await validacao.findAll({ include: [{ model: coleta }] });
  },

  async buscarValidacaoPorId(id) {
    return await validacao.findByPk(id, { include: [{ model: coleta }] });
  }
};

module.exports = validacaoService;
