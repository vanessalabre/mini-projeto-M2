const express = require('express');
const router = express.Router();
const tarefaController = require('../controllers/tarefaController');
const { validarTarefa, validarStatus } = require('../middlewares/validation');

// POST /tarefas - Criar tarefa
router.post('/', validarTarefa, tarefaController.criarTarefa);

// GET /tarefas - Listar todas
router.get('/', tarefaController.listarTarefas);

// GET /tarefas/:id - Buscar por ID
router.get('/:id', tarefaController.buscarTarefaPorId);

// PUT /tarefas/:id - Atualizar completa
router.put('/:id', validarTarefa, tarefaController.atualizarTarefa);

// PATCH /tarefas/:id/status - Atualizar status
router.patch('/:id/status', validarStatus, tarefaController.atualizarStatus);

// DELETE /tarefas/:id - Deletar
router.delete('/:id', tarefaController.deletarTarefa);

module.exports = router;