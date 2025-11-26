-- ============================================
-- SCRIPT DE CRIAÇÃO DO BANCO DE DADOS
-- Execute este script no MySQL para criar todas as tabelas
-- ============================================

-- Criar banco de dados (se não existir)
-- CREATE DATABASE IF NOT EXISTS recicla;
-- USE recicla;

-- ============================================
-- 1. TABELA: usuarios (BASE - deve ser criada primeiro)
-- ============================================
CREATE TABLE IF NOT EXISTS usuarios (
    usuario_id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(50) NOT NULL,
    cpf VARCHAR(11) UNIQUE,
    email VARCHAR(50) NOT NULL UNIQUE,
    telefone VARCHAR(20) NOT NULL,
    endereco VARCHAR(100) NOT NULL,
    senha VARCHAR(255) NOT NULL,
    status BOOLEAN NOT NULL DEFAULT TRUE,
    nivel_conta ENUM('bronze', 'prata', 'ouro', 'platina', 'diamante') NOT NULL DEFAULT 'bronze'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 2. TABELA: empresa_parceira
-- ============================================
CREATE TABLE IF NOT EXISTS empresa_parceira (
    empresa_id INT AUTO_INCREMENT PRIMARY KEY,
    nome_empresa VARCHAR(50) NOT NULL,
    cnpj VARCHAR(14) NOT NULL UNIQUE,
    contato VARCHAR(50) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    endereco VARCHAR(100) NOT NULL,
    status BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 3. TABELA: registros (depende de usuarios)
-- ============================================
CREATE TABLE IF NOT EXISTS registros (
    registro_id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    descricao VARCHAR(255),
    localizacao VARCHAR(255) NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    status ENUM('pendente', 'coletado', 'cancelado') DEFAULT 'pendente',
    data_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_coleta DATETIME,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 4. TABELA: coleta (depende de usuarios e registros)
-- ============================================
CREATE TABLE IF NOT EXISTS coleta (
    coleta_id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    registro_id INT,
    coletor_id INT,
    titulo VARCHAR(255),
    descricao TEXT,
    tipo_residuo VARCHAR(12),
    quantidade_residuo INT,
    local_coleta VARCHAR(50) NOT NULL,
    arquivo_coleta VARCHAR(255) NOT NULL,
    data_coleta DATE NOT NULL,
    hora_coleta TIME NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    status ENUM('pendente', 'aceita', 'em_andamento', 'finalizada', 'cancelada') DEFAULT 'pendente',
    status_coleta BOOLEAN NOT NULL DEFAULT TRUE,
    pontos_coleta INT DEFAULT 0,
    status_analise_ia BOOLEAN NOT NULL DEFAULT FALSE,
    material_detectado VARCHAR(100),
    confianca_ia FLOAT,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (registro_id) REFERENCES registros(registro_id) ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (coletor_id) REFERENCES usuarios(usuario_id) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 5. TABELA: validacao (depende de coleta)
-- ============================================
CREATE TABLE IF NOT EXISTS validacao (
    validacao_id INT AUTO_INCREMENT PRIMARY KEY,
    coleta_id INT NOT NULL,
    resultado_ia ENUM('aprovado', 'reprovado') NOT NULL,
    confianca DECIMAL(5,2) NOT NULL,
    quantidade_final INT(4) NOT NULL,
    data_validacao DATE NOT NULL,
    hora_validacao TIME NOT NULL,
    observacao VARCHAR(100),
    FOREIGN KEY (coleta_id) REFERENCES coleta(coleta_id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 6. TABELA: beneficio (depende de empresa_parceira)
-- ============================================
CREATE TABLE IF NOT EXISTS beneficio (
    beneficio_id INT AUTO_INCREMENT PRIMARY KEY,
    nome_beneficio VARCHAR(50) NOT NULL,
    descricao VARCHAR(100) NOT NULL,
    pontos_necessarios INT NOT NULL,
    empresa_id INT NOT NULL,
    FOREIGN KEY (empresa_id) REFERENCES empresa_parceira(empresa_id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 7. TABELA: registro_pontuacao (depende de usuarios)
-- NOTA: Deve ser criada ANTES de pontuacao
-- ============================================
CREATE TABLE IF NOT EXISTS registro_pontuacao (
    registro_pontuacao_id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    pontos INT NOT NULL DEFAULT 0,
    data_registro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 8. TABELA: pontuacao (depende de usuarios, coleta e registro_pontuacao)
-- ============================================
CREATE TABLE IF NOT EXISTS pontuacao (
    pontuacao_id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    registro_id INT,
    coleta_id INT,
    pontos INT(4) NOT NULL,
    data_pontos DATE NOT NULL,
    origem_pontos ENUM('registro', 'coleta', 'bonus') NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON UPDATE CASCADE ON DELETE CASCADE,
    -- registro_id referencia registro_pontuacao (se necessário)
    -- FOREIGN KEY (registro_id) REFERENCES registro_pontuacao(registro_pontuacao_id) ON UPDATE CASCADE ON DELETE SET NULL,
    FOREIGN KEY (coleta_id) REFERENCES coleta(coleta_id) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 9. TABELA: conquistas (depende de usuarios)
-- ============================================
CREATE TABLE IF NOT EXISTS conquistas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    icon VARCHAR(10) NOT NULL,
    color VARCHAR(7) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 10. TABELA: troca (depende de usuarios)
-- ============================================
CREATE TABLE IF NOT EXISTS troca (
    troca_id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    descricao VARCHAR(255),
    data DATETIME NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- 11. TABELA: tokens (depende de coleta)
-- ============================================
CREATE TABLE IF NOT EXISTS tokens (
    id INT AUTO_INCREMENT PRIMARY KEY,
    coleta_id INT NOT NULL,
    token VARCHAR(7) NOT NULL UNIQUE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    usado TINYINT(1) DEFAULT 0,
    FOREIGN KEY (coleta_id) REFERENCES coleta(coleta_id) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- ÍNDICES para melhorar performance
-- ============================================
CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_usuarios_cpf ON usuarios(cpf);
CREATE INDEX idx_coleta_status ON coleta(status);
CREATE INDEX idx_coleta_usuario ON coleta(usuario_id);
CREATE INDEX idx_coleta_coletor ON coleta(coletor_id);
CREATE INDEX idx_tokens_token ON tokens(token);
CREATE INDEX idx_tokens_coleta ON tokens(coleta_id);
CREATE INDEX idx_registros_usuario ON registros(usuario_id);
CREATE INDEX idx_pontuacao_usuario ON pontuacao(usuario_id);

-- ============================================
-- FIM DO SCRIPT
-- ============================================

