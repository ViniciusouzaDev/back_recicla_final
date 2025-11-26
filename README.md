
{
  "nome": "Luke Skywalker",
  "cpf": "12345678901",
  "email": "luke@starwars.com",
  "senha": "123456",
  "telefone": "11999999999",
  "endereco": "Tatooine, Setor Arkanis, Galáxia Muito Distante",
  "status": true,
  "nivel_conta": "bronze"
}


Credenciais de teste 

{
  "nome": "Marcelo Batista",
  "cpf": "12345678901",
  "email": "marcelo@email.com",
  "telefone": "11999999999",
  "endereco": "Rua Exemplo, 123, São Paulo, SP",
  "senha": "SenhaForte123!",
  "status": true,
  "nivel_conta": "prata"
}

  "email": "marcelo@email.com",
    "senha": "SenhaForte123!",

{
    "message": "Usuário criado com sucesso",
    "usuario": {
        "id": 24,
        "nome": "Marcelo Batista",
        "email": "marcelo@email.com",
        "nivel_conta": "bronze"
    }
}

 

rota: http://localhost:3000/api/auth/login



---

### **Tabela: usuarios**

```sql
CREATE TABLE usuarios (
    usuario_id INT(6) PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(50) NOT NULL,
    cpf VARCHAR(11) UNIQUE, 
    email VARCHAR(50) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    endereco VARCHAR(100) NOT NULL,
    senha VARCHAR(255) NOT NULL,
    status BOOLEAN NOT NULL DEFAULT TRUE,
    nivel_conta ENUM('bronze','prata','ouro','platina') NOT NULL DEFAULT 'bronze'
);
```

---

### **Tabela: empresaParceira**

```sql
CREATE TABLE empresa_parceira (
    empresas_parceiras_id INT(6) PRIMARY KEY AUTO_INCREMENT,
    nome_empresa VARCHAR(50) NOT NULL,
    cnpj VARCHAR(14) UNIQUE NOT NULL,
    contato VARCHAR(50) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    endereco VARCHAR(100) NOT NULL,
    status BOOLEAN NOT NULL DEFAULT TRUE
);
```


---

### **Tabela: registro**

```sql
CREATE TABLE registro (
    registro_id INT(6) PRIMARY KEY AUTO_INCREMENT,
    usuario_id INT(6) NOT NULL,
    tipo_residuo VARCHAR(12) NOT NULL,
    quantidade_residuo INT(4) NULL,
    local_registro VARCHAR(50) NOT NULL,
    arquivo_registro_url VARCHAR(255) NULL,
    data_registro DATE NOT NULL,
    hora_registro TIME NOT NULL,
    status_registro BOOLEAN NOT NULL,
    pontos_previstos INT(4) NOT NULL,
    observacao VARCHAR(100) NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id)
);
```

---

### **Tabela: coleta**

```sql
CREATE TABLE coleta (
    coleta_id INT(6) PRIMARY KEY AUTO_INCREMENT,
    usuario_id INT(6) NOT NULL,
    registro_id INT(6) NOT NULL,
    tipo_residuo VARCHAR(12) NOT NULL,
    quantidade_residuo INT(4) NULL,
    local_coleta VARCHAR(50) NOT NULL,
    arquivo_coleta_url VARCHAR(255) NOT NULL,
    data_coleta DATE NOT NULL,
    hora_coleta TIME NOT NULL,
    status_coleta BOOLEAN NOT NULL,
    pontos_coleta INT(4) NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id),
    FOREIGN KEY (registro_id) REFERENCES registro(registro_id)
);
```

---

### **Tabela: validacao**

```sql
CREATE TABLE validacao (
    validacao_id INT(6) PRIMARY KEY AUTO_INCREMENT,
    coleta_id INT(6) NOT NULL,
    resultado_ia ENUM('aprovado', 'reprovado') NOT NULL,
    confianca DECIMAL(5,2) NOT NULL,
    quantidade_final INT(4) NOT NULL,
    data_validacao DATE NOT NULL,
    hora_validacao TIME NOT NULL,
    observacao VARCHAR(100) NULL,
    FOREIGN KEY (coleta_id) REFERENCES coleta(coleta_id)
);
```

---

### **Tabela: pontuacao**

```sql
CREATE TABLE pontuacao (
    pontuacao_id INT(6) PRIMARY KEY AUTO_INCREMENT,
    usuario_id INT(6) NOT NULL,
    coleta_id INT(6) NULL,
    pontos INT(4) NOT NULL,
    data_pontos DATE NOT NULL,
    origem_pontos ENUM('registro', 'coleta', 'bonus') NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(usuario_id),
    FOREIGN KEY (coleta_id) REFERENCES coleta(coleta_id)
);
```

---

### **View: ranking (derivado)**

```
Ranking (derivado)
------------------
usuario_id
nome
nivel_conta
pontos_totais
posicao
ultima_atualizacao
-- Observação: Ranking calculado dinamicamente a partir das tabelas 'usuarios' e 'pontuacao'
```

---

### **Tabela: beneficio**

```sql
CREATE TABLE beneficio (
    beneficio_id INT(6) PRIMARY KEY AUTO_INCREMENT,
    nome_beneficio VARCHAR(50) NOT NULL,
    descricao VARCHAR(100) NOT NULL,
    pontos_necessarios INT(4) NOT NULL,
    empresa_id INT(6) NOT NULL,
    FOREIGN KEY (empresa_id) REFERENCES empresa(empresa_id)
);
```



{
  "nome": "João Silva",
  "email": "joao.silva@email.com",
  "pontuacao": 450,
  "progressoMensal": 10,
  "conquistas": [
    { "id": 1, "nome": "Primeira Reciclagem", "icone": "🏆", "cor": "#FFD700" },
    { "id": 2, "nome": "Eco Warrior", "icone": "🛡️", "cor": "#32CD32" }
  ]
}






cimport sys
import torch
import json
import os
import pandas as pd

CLASSES_RECICLAVEIS = {
    'bottle': 'garrafa',
    'cup': 'copo',
    'can': 'lata',
    'book': 'livro',
    'cell phone': 'celular',
    'laptop': 'notebook',
    'tv': 'televisão',
    'remote': 'controle remoto'
}

CONFIDENCE_THRESHOLD = 0.15

def main(image_path):
    print(f" Processando imagem: {image_path}")

    # Carregar modelo pré-treinado YOLOv5 (usa ultralytics/yolov5)
    model = torch.hub.load("ultralytics/yolov5", "yolov5m", pretrained=True)

    # Executar detecção na imagem
    results = model(image_path)

    # Extrair detecções como DataFrame
    detections = results.pandas().xyxy[0]

    print("\n Todas as detecções:")
    for idx, row in detections.iterrows():
        nome = row['name']
        conf = row['confidence']
        xmin, ymin, xmax, ymax = map(int, [row['xmin'], row['ymin'], row['xmax'], row['ymax']])
        print(f"  - {nome} (confiança: {conf:.2f}) bbox: [{xmin},{ymin},{xmax},{ymax}]")

    # Filtrar por confiança mínima
    detections = detections[detections['confidence'] >= CONFIDENCE_THRESHOLD]

    # Filtrar só recicláveis
    reciclaveis = detections[detections['name'].isin(CLASSES_RECICLAVEIS.keys())]

    # Contar quantidade por classe
    contagem = reciclaveis['name'].value_counts().sort_index()

    print(f"\n Materiais recicláveis detectados (confiança >= {CONFIDENCE_THRESHOLD}):")
    if contagem.empty:
        print("  Nenhum item reciclável detectado.")
    else:
        for classe_en, qtd in contagem.items():
            print(f"  - {CLASSES_RECICLAVEIS[classe_en]} ({classe_en}): {qtd}")
        print(f"\n Total de recicláveis detectados: {contagem.sum()}")

    # Salvar imagem anotada (em runs/detect/exp...)
    results.save()

    # Montar resultado para JSON
    resultado = {
        "total_reciclaveis": int(contagem.sum()) if not contagem.empty else 0,
        "detalhes": {CLASSES_RECICLAVEIS[k]: int(v) for k, v in contagem.items()} if not contagem.empty else {},
        "todas_deteccoes": [
            {
                "nome": row['name'],
                "conf": float(row['confidence']),
                "bbox": [int(row['xmin']), int(row['ymin']), int(row['xmax']), int(row['ymax'])]
            }
            for _, row in detections.iterrows()
        ]
    }

    # Salvar resultado JSON na mesma pasta da imagem com sufixo _resultado.json
    json_path = os.path.splitext(image_path)[0] + '_resultado.json'
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(resultado, f, indent=2, ensure_ascii=False)

    print(f"\n Resultado salvo em '{json_path}'.")
    print(" Imagem anotada salva em 'runs/detect/expX/'.")  # expX = número automático

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Uso: python run_yolo.py <caminho_da_imagem>")
    else:
        main(sys.argv[1])



corrija pfv







const express = require('express');
const cors = require('cors');

// Rotas
const coletaRoutes = require('./routes/coletaRoutes');
const usuariosRoutes = require('./routes/usuariosRoutes');
const registroRoutes = require('./routes/registroRoutes');
const trocaRoutes = require('./routes/trocaRoutes');
const registroPontuacaoRoutes = require('./routes/registroPontuacaoRoutes');
const authRoutes = require('./routes/authRoutes');
const validacaoRoutes = require('./routes/validacaoRoutes');
const pontuacaoRoutes = require('./routes/pontuacaoRoutes');
const uploadsRouter = require('./routes/uploadsRoutes');

// Novas rotas
const empresaRoutes = require('./routes/empresaParceiraRoutes');
const beneficioRoutes = require('./routes/beneficioRoutes');
const conquistaRoutes = require('./routes/conquistaRoutes'); 

// Swagger
const setupSwagger = require('./swagger');

// Cria a aplicação
const app = express();

// Middlewares globais
app.use(cors());              // Permite CORS
app.use(express.json());       // Parse JSON

// Setup Swagger para documentação
setupSwagger(app);

// Rotas da API
app.use('/api/coleta', coletaRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/registro', registroRoutes);
app.use('/api/troca', trocaRoutes);
app.use('/api/registro-pontuacao', registroPontuacaoRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/empresas', empresaRoutes);
app.use('/api/beneficios', beneficioRoutes);
app.use('/api/validacao', validacaoRoutes);
app.use('/api/pontuacao', pontuacaoRoutes);
app.use('/api/uploads', uploadsRouter);

// Nova rota de conquistas
app.use('/api/conquistas', conquistaRoutes); 

// Servir arquivos estáticos (ex: fotos)
app.use('/uploads', express.static('uploads'));

// Rota inicial - Tela de boas-vindas interativa
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>API Recicla3</title>
      <style>
        body { font-family: Arial, sans-serif; background-color: #f5f5f5; color: #333; margin: 0; padding: 0; }
        .container { max-width: 800px; margin: 50px auto; background: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 0 15px rgba(0,0,0,0.1); text-align: center; }
        h1 { color: #4CAF50; }
        a { display: inline-block; margin: 10px; text-decoration: none; color: #fff; background-color: #4CAF50; padding: 10px 20px; border-radius: 5px; transition: background 0.3s; }
        a:hover { background-color: #45a049; }
        ul { text-align: left; }
        button { padding: 8px 16px; margin: 5px; border: none; border-radius: 5px; background-color: #2196F3; color: #fff; cursor: pointer; }
        button:hover { background-color: #0b7dda; }
        pre { background: #eee; padding: 10px; border-radius: 5px; overflow-x: auto; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Bem-vindo à API Recicla3</h1>
        <p>Gerencie coletas, usuários, registros, pontuações e benefícios de forma simples!</p>

        <div>
          <a href="/api-docs" target="_blank">📚 Documentação Swagger</a>
          <a href="/uploads" target="_blank">🖼️ Ver arquivos enviados</a>
        </div>

        <h3>Principais rotas:</h3>
        <ul>
          <li><strong>/api/coleta</strong> - Gerenciamento de coletas</li>
          <li><strong>/api/usuarios</strong> - Gerenciamento de usuários</li>
          <li><strong>/api/registro</strong> - Registro de atividades</li>
          <li><strong>/api/troca</strong> - Gerenciamento de trocas</li>
          <li><strong>/api/registro-pontuacao</strong> - Pontuação dos usuários</li>
          <li><strong>/api/auth</strong> - Autenticação e login</li>
          <li><strong>/api/empresas</strong> - Empresas parceiras</li>
          <li><strong>/api/beneficios</strong> - Benefícios vinculados às empresas</li>
        </ul>

        <h3>Teste rápido das rotas:</h3>
        <button onclick="fetchRoute('/api/coleta')">/api/coleta</button>
        <button onclick="fetchRoute('/api/usuarios')">/api/usuarios</button>
        <button onclick="fetchRoute('/api/registro')">/api/registro</button>
        <button onclick="fetchRoute('/api/troca')">/api/troca</button>
        <button onclick="fetchRoute('/api/registro-pontuacao')">/api/registro-pontuacao</button>
        <button onclick="fetchRoute('/api/auth')">/api/auth</button>
        <button onclick="fetchRoute('/api/empresas')">/api/empresas</button>
        <button onclick="fetchRoute('/api/beneficios')">/api/beneficios</button>

        <pre id="response"></pre>

        <p>🚀 API pronta para uso!</p>
      </div>

      <script>
        async function fetchRoute(route) {
          try {
            const res = await fetch(route);
            const data = await res.json();
            document.getElementById('response').textContent = JSON.stringify(data, null, 2);
          } catch (err) {
            document.getElementById('response').textContent = 'Erro: ' + err.message;
          }
        }
      </script>
    </body>
    </html>
  `);
});

// Função para normalizar porta
function normalizePort(val) {
  const port = parseInt(val, 10);
  if (isNaN(port)) return val;
  if (port >= 0) return port;
  return false;
}

const PORT = normalizePort(process.env.PORT || '3000');

// Inicia o servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log('------------------------------------');
  console.log(`🚀 Servidor iniciado com sucesso!`);
  console.log(`🌐 Acesse: http://localhost:${PORT}`);
  console.log(`📚 Documentação Swagger: http://localhost:${PORT}/api-docs`);
  console.log('------------------------------------');
});

// Tratamento de erros básicos
app.on('error', (err) => {
  console.error('❌ Erro ao iniciar servidor:', err);
});
