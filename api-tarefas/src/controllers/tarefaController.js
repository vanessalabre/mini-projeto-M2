const Tarefa = require('../models/Tarefa');

// Criar tarefa
const criarTarefa = async (req, res) => {
  try {
    const { titulo, descricao, status } = req.body;
    const tarefa = await Tarefa.create({ titulo, descricao, status });
    res.status(201).json(tarefa);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar tarefa.' });
  }
};

// Listar todas as tarefas
const listarTarefas = async (req, res) => {
  try {
    const tarefas = await Tarefa.findAll();
    res.json(tarefas);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao listar tarefas.' });
  }
};

// Buscar tarefa por ID
const buscarTarefaPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const tarefa = await Tarefa.findByPk(id);
    if (!tarefa) {
      return res.status(404).json({ error: 'Tarefa não encontrada.' });
    }
    res.json(tarefa);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar tarefa.' });
  }
};

// Atualizar tarefa completa
const atualizarTarefa = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descricao, status } = req.body;
    const tarefa = await Tarefa.findByPk(id);
    if (!tarefa) {
      return res.status(404).json({ error: 'Tarefa não encontrada.' });
    }
    await tarefa.update({ titulo, descricao, status });
    res.json(tarefa);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar tarefa.' });
  }
};

// Atualizar status da tarefa
const atualizarStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const tarefa = await Tarefa.findByPk(id);
    if (!tarefa) {
      return res.status(404).json({ error: 'Tarefa não encontrada.' });
    }
    await tarefa.update({ status });
    res.json(tarefa);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar status.' });
  }
};

// Deletar tarefa
const deletarTarefa = async (req, res) => {
  try {
    const { id } = req.params;
    const tarefa = await Tarefa.findByPk(id);
    if (!tarefa) {
      return res.status(404).json({ error: 'Tarefa não encontrada.' });
    }
    await tarefa.destroy();
    res.status(204).send(); // No Content
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar tarefa.' });
  }
};

module.exports = {
  criarTarefa,
  listarTarefas,
  buscarTarefaPorId,
  atualizarTarefa,
  atualizarStatus,
  deletarTarefa,
};