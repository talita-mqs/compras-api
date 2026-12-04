const { db } = require('../database/inMemoryDb');
const Product = require('../models/Product');
const { createLogger } = require('../utils/logger');

const logger = createLogger('REPOSITORY:Product');

function findAll({ category } = {}) {
  logger.debug('Listando produtos', { category });
  let rows = db.products;
  if (category) {
    rows = rows.filter((p) => p.category.toLowerCase() === String(category).toLowerCase());
  }
  return rows.map((row) => new Product(row));
}

function findById(id) {
  logger.debug('Buscando produto por id', { id });
  const row = db.products.find((p) => p.id === id);
  return row ? new Product(row) : null;
}

function decreaseStock(id, quantity) {
  const row = db.products.find((p) => p.id === id);
  const before = row.stock;
  row.stock -= quantity;
  logger.info('Estoque atualizado', { productId: id, before, after: row.stock, quantity });
  return new Product(row);
}

module.exports = { findAll, findById, decreaseStock };
