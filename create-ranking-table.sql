-- Script SQL para criar a tabela de ranking
-- Execute este script no seu banco de dados MySQL

CREATE TABLE IF NOT EXISTS `ranking` (
  `ranking_id` INT NOT NULL AUTO_INCREMENT,
  `usuario_id` INT NOT NULL,
  `pontuacao_total` INT NOT NULL DEFAULT 0,
  `posicao` INT NULL,
  `data_atualizacao` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`ranking_id`),
  UNIQUE KEY `unique_usuario` (`usuario_id`),
  INDEX `idx_pontuacao_total` (`pontuacao_total`),
  INDEX `idx_posicao` (`posicao`),
  CONSTRAINT `fk_ranking_usuario`
    FOREIGN KEY (`usuario_id`)
    REFERENCES `usuarios` (`usuario_id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Comentários sobre a tabela
-- ranking_id: ID único do registro de ranking
-- usuario_id: ID do usuário (chave estrangeira para usuarios)
-- pontuacao_total: Total de pontos do usuário
-- posicao: Posição do usuário no ranking (será calculada automaticamente)
-- data_atualizacao: Data da última atualização do ranking







