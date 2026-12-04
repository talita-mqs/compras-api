const { db, nextId } = require('../database/inMemoryDb');
const User = require('../models/User');
const { createLogger } = require('../utils/logger');

const logger = createLogger('REPOSITORY:User');

function findByEmail(email) {
  logger.debug('Buscando usuário por email', { email });
  const row = db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
  return row ? new User(row) : null;
}

function findById(id) {
  logger.debug('Buscando usuário por id', { id });
  const row = db.users.find((u) => u.id === id);
  return row ? new User(row) : null;
}

function create({ name, email, passwordHash }) {
  const row = {
    id: nextId('users'),
    name,
    email,
    passwordHash,
    createdAt: new Date().toISOString(),
  };
  db.users.push(row);
  logger.info('Usuário persistido', { id: row.id, email });
  return new User(row);
}

module.exports = { findByEmail, findById, create };
