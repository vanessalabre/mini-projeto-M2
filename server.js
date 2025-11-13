require('dotenv').config();
const app = require('./api-tarefas/src/app');
const sequelize = require('./api-tarefas/src/config/database');

const PORT = process.env.PORT || 3000;

// Sincronizar banco de dados e iniciar servidor
sequelize.sync({ force: false }) // force: false para não recriar tabelas a cada execução
  .then(() => {
    console.log('Banco de dados sincronizado.');
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Erro ao sincronizar banco:', error);
  });