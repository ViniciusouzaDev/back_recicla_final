const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const RegistroPontuacao = sequelize.define('registro_pontuacao', {
    registro_pontuacao_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'usuarios',
        key: 'usuario_id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    pontos: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    data_registro: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    pontuacao_total: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
    }
  }, {
    timestamps: false,
    tableName: 'registro_pontuacao',
    hooks: {
      // Hook executado após criar um novo registro
      afterCreate: async (registro, options) => {
        try {
          // Calcula o total de pontos do usuário
          const total = await RegistroPontuacao.sum('pontos', {
            where: { usuario_id: registro.usuario_id }
          });

          // Atualiza o registro atual com o total
          await registro.update({ pontuacao_total: total || 0 }, { transaction: options.transaction });

          // Atualiza todos os registros anteriores do mesmo usuário com o novo total
          await RegistroPontuacao.update(
            { pontuacao_total: total || 0 },
            {
              where: { usuario_id: registro.usuario_id },
              transaction: options.transaction
            }
          );

          console.log(`✅ Pontuação total atualizada para usuário ${registro.usuario_id}: ${total || 0} pontos`);

          // Atualiza o ranking do usuário
          try {
            const rankingService = require('../services/rankingService');
            await rankingService.atualizarRankingUsuario(registro.usuario_id);
            console.log(`✅ Ranking atualizado para usuário ${registro.usuario_id}`);
          } catch (rankingError) {
            console.error('⚠️ Erro ao atualizar ranking:', rankingError);
            // Não falha a operação se o ranking falhar
          }
        } catch (error) {
          console.error('❌ Erro ao atualizar pontuação total:', error);
          // Não lança erro para não quebrar a criação do registro
        }
      },
      // Hook executado após deletar um registro
      afterDestroy: async (registro, options) => {
        try {
          // Recalcula o total após deletar
          const total = await RegistroPontuacao.sum('pontos', {
            where: { usuario_id: registro.usuario_id }
          });

          // Atualiza todos os registros restantes do usuário
          await RegistroPontuacao.update(
            { pontuacao_total: total || 0 },
            {
              where: { usuario_id: registro.usuario_id },
              transaction: options.transaction
            }
          );

          console.log(`✅ Pontuação total recalculada após deletar registro para usuário ${registro.usuario_id}: ${total || 0} pontos`);

          // Atualiza o ranking do usuário
          try {
            const rankingService = require('../services/rankingService');
            await rankingService.atualizarRankingUsuario(registro.usuario_id);
            console.log(`✅ Ranking atualizado após deletar registro para usuário ${registro.usuario_id}`);
          } catch (rankingError) {
            console.error('⚠️ Erro ao atualizar ranking:', rankingError);
            // Não falha a operação se o ranking falhar
          }
        } catch (error) {
          console.error('❌ Erro ao recalcular pontuação total após deletar:', error);
        }
      }
    }
  });

  return RegistroPontuacao;
};
