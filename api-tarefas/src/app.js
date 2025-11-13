const express = require('express');
const tarefaRoutes = require('./routes/tarefaRoutes');

const app = express();

// Middlewares
app.use(express.json()); // Para parsear JSON no body das requisições

// Rotas
app.use('/tarefas', tarefaRoutes);

// Middleware de erro global (opcional, para capturar erros não tratados)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Algo deu errado!' });
});

module.exports = app;