const fs = require('fs');
const path = require('path');

// Pasta de uploads
const uploadsDir = path.join(__dirname, '..', 'uploads');

// Listar arquivos
const listarUploads = (req, res) => {
  fs.readdir(uploadsDir, (err, files) => {
    if (err) return res.status(500).json({ error: 'Erro ao listar arquivos' });

    const apenasArquivos = files.filter(file => fs.statSync(path.join(uploadsDir, file)).isFile());
    res.json(apenasArquivos);
  });
};

// Fazer upload
const uploadArquivo = (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Nenhum arquivo enviado' });
  res.json({ message: 'Upload realizado com sucesso', arquivo: req.file.filename });
};

// Deletar arquivo
const deletarUpload = (req, res) => {
  const { nome } = req.params;
  const filePath = path.join(uploadsDir, nome);

  if (!fs.existsSync(filePath)) return res.status(404).json({ error: 'Arquivo não encontrado' });

  fs.unlinkSync(filePath);
  res.json({ message: 'Arquivo deletado com sucesso' });
};

// Atualizar arquivo
const atualizarUpload = (req, res) => {
  const { nome } = req.params; // nome do arquivo antigo
  const filePath = path.join(uploadsDir, nome);

  if (!fs.existsSync(filePath)) return res.status(404).json({ error: 'Arquivo antigo não encontrado' });
  if (!req.file) return res.status(400).json({ error: 'Nenhum arquivo enviado para atualização' });

  // Remove arquivo antigo
  fs.unlinkSync(filePath);

  // O multer já salvou o novo arquivo em uploads/
  res.json({ message: 'Arquivo atualizado com sucesso', arquivo: req.file.filename });
};

module.exports = {
  listarUploads,
  uploadArquivo,
  deletarUpload,
  atualizarUpload,
};
