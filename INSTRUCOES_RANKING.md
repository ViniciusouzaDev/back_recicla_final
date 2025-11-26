# 🏆 Sistema de Ranking - Instruções

## ✅ O que foi implementado

1. **Tabela `ranking`** criada no modelo Sequelize
2. **Serviço de ranking** (`rankingService.js`) com funções para:
   - Atualizar ranking de um usuário
   - Recalcular posições automaticamente
   - Listar ranking ordenado (maior para menor)
   - Sincronizar ranking para todos os usuários
3. **Atualização automática** quando pontos são adicionados/deletados
4. **Rota de ranking** atualizada para usar a tabela

---

## 📋 Passo 1: Criar a Tabela no Banco de Dados

Execute o script SQL no seu banco de dados MySQL:

```sql
-- Execute o arquivo create-ranking-table.sql
-- Ou copie e cole o conteúdo abaixo no seu cliente MySQL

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
```

**Ou execute o arquivo:**
```bash
mysql -u seu_usuario -p seu_banco < create-ranking-table.sql
```

---

## 🔄 Passo 2: Sincronizar o Ranking (PRIMEIRA VEZ)

Após criar a tabela, você precisa sincronizar o ranking para todos os usuários existentes:

### Via Postman/Insomnia:
```
POST http://localhost:3000/api/pontuacao/ranking/sincronizar
Headers:
  Authorization: Bearer <seu_token>
```

### Via PowerShell:
```powershell
# 1. Fazer login primeiro
$login = Invoke-RestMethod -Uri "http://localhost:3000/api/usuarios/login" `
  -Method Post -ContentType "application/json" `
  -Body '{"email":"seu_email@email.com","senha":"sua_senha"}'

# 2. Sincronizar ranking
Invoke-RestMethod -Uri "http://localhost:3000/api/pontuacao/ranking/sincronizar" `
  -Method Post -Headers @{"Authorization"="Bearer $($login.token)"} `
  -ContentType "application/json"
```

---

## 📊 Como Funciona

### Atualização Automática

O ranking é atualizado automaticamente quando:
- ✅ Um novo registro de pontuação é criado
- ✅ Um registro de pontuação é deletado

Os hooks do Sequelize em `registro_pontuacao.js` chamam automaticamente `rankingService.atualizarRankingUsuario()`.

### Ordenação

O ranking é sempre ordenado do **maior para o menor** (`pontuacao_total DESC`).

### Posições

As posições são recalculadas automaticamente sempre que o ranking é atualizado:
- Posição 1 = maior pontuação
- Posição 2 = segunda maior pontuação
- E assim por diante...

---

## 🚀 Endpoints Disponíveis

### 1. Listar Ranking
```
GET /api/pontuacao/ranking
Headers: Authorization: Bearer <token>
```

**Resposta:**
```json
{
  "success": true,
  "data": [
    {
      "posicao": 1,
      "usuario_id": 5,
      "pontuacao_total": 500,
      "data_atualizacao": "2024-01-15T10:30:00.000Z",
      "usuario": {
        "usuario_id": 5,
        "nome": "João Silva",
        "email": "joao@email.com",
        "nivel_conta": "ouro"
      }
    },
    {
      "posicao": 2,
      "usuario_id": 2,
      "pontuacao_total": 300,
      "data_atualizacao": "2024-01-15T09:20:00.000Z",
      "usuario": {
        "usuario_id": 2,
        "nome": "Maria Santos",
        "email": "maria@email.com",
        "nivel_conta": "prata"
      }
    }
  ]
}
```

### 2. Sincronizar Ranking
```
POST /api/pontuacao/ranking/sincronizar
Headers: Authorization: Bearer <token>
```

**Resposta:**
```json
{
  "success": true,
  "message": "Ranking sincronizado com sucesso",
  "sucesso": true,
  "usuariosAtualizados": 10
}
```

---

## 📝 Estrutura da Tabela

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `ranking_id` | INT | ID único do registro |
| `usuario_id` | INT | ID do usuário (FK para usuarios) |
| `pontuacao_total` | INT | Total de pontos do usuário |
| `posicao` | INT | Posição no ranking (1 = primeiro lugar) |
| `data_atualizacao` | DATETIME | Data da última atualização |

---

## ✅ Checklist

- [ ] Tabela `ranking` criada no banco de dados
- [ ] Servidor Node.js reiniciado
- [ ] Sincronização executada (uma vez)
- [ ] Ranking testado no frontend
- [ ] Verificar se ranking atualiza automaticamente ao adicionar pontos

---

## 🐛 Troubleshooting

### Problema: Ranking não aparece
- Verifique se a tabela foi criada corretamente
- Execute a sincronização: `POST /api/pontuacao/ranking/sincronizar`
- Verifique os logs do servidor

### Problema: Posições não estão corretas
- As posições são recalculadas automaticamente
- Se necessário, execute a sincronização novamente

### Problema: Ranking não atualiza automaticamente
- Verifique se os hooks estão funcionando (veja logs do servidor)
- Verifique se `rankingService` está sendo importado corretamente

---

## 🎉 Pronto!

Agora o ranking está funcionando com uma tabela dedicada e será atualizado automaticamente sempre que pontos forem adicionados ou removidos!







