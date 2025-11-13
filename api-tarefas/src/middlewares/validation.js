const validarTarefa = (req, res, next) => {
  const { titulo, status } = req.body;
  const statusPermitidos = ['a fazer', 'em andamento', 'concluída'];

  if (!titulo || titulo.trim() === '') {
    return res.status(400).json({ error: 'Título é obrigatório e não pode ser vazio.' });
  }

  if (status && !statusPermitidos.includes(status)) {
    return res.status(400).json({ error: 'Status deve ser um dos valores: a fazer, em andamento, concluída.' });
  }

  next();
};

const validarStatus = (req, res, next) => {
  const { status } = req.body;
  const statusPermitidos = ['a fazer', 'em andamento', 'concluída'];

  if (!status || !statusPermitidos.includes(status)) {
    return res.status(400).json({ error: 'Status é obrigatório e deve ser um dos valores: a fazer, em andamento, concluída.' });
  }

  next();
};

module.exports = { validarTarefa, validarStatus };