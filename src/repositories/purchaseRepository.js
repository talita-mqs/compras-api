const { db, nextId } = require('../database/inMemoryDb');
const Purchase = require('../models/Purchase');
const { createLogger } = require('../utils/logger');

const logger = createLogger('REPOSITORY:Purchase');

function findByUserId(userId) {
  logger.debug('Listando compras do usuário', { userId });
  return db.purchases.filter((p) => p.userId === userId).map((row) => new Purchase(row));
}

function findById(id) {
  logger.debug('Buscando compra por id', { id });
  const row = db.purchases.find((p) => p.id === id);
  return row ? new Purchase(row) : null;
}

function create({ userId, items, total, paymentMethod }) {
  const row = {
    id: nextId('purchases'),
    userId,
    items,
    total,
    paymentMethod,
    status: 'CONCLUIDA',
    createdAt: new Date().toISOString(),
  };
  db.purchases.push(row);
  logger.info('Compra persistida', { id: row.id, userId, total });
  return new Purchase(row);
}

module.exports = { findByUserId, findById, create };
