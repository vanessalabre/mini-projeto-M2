const { Sequelize } = require('sequelize');
const path = require('path');
require('dotenv').config();

const dbPath = process.env.DB_PATH;
const dbName = process.env.DB_NAME;

const storage = dbPath && dbName
  ? path.join(dbPath, dbName)
  : path.join(__dirname, '../../database.sqlite');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage,
  logging: false, // Desabilita logs do Sequelize no console
});

module.exports = sequelize;