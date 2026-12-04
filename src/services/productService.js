const productRepository = require('../repositories/productRepository');
const AppError = require('../utils/AppError');
const { createLogger } = require('../utils/logger');

const logger = createLogger('SERVICE:Product');

function list(filters) {
  const products = productRepository.findAll(filters);
  logger.info('Produtos listados', { count: products.length, filters });
  return products.map((p) => p.toJSON());
}

function getById(id) {
  const productId = Number(id);
  if (!Number.isInteger(productId) || productId <= 0) {
    logger.warn('Id de produto inválido', { id });
    throw new AppError('Id de produto inválido', 400);
  }

  const product = productRepository.findById(productId);
  if (!product) {
    logger.warn('Produto não encontrado', { productId });
    throw new AppError('Produto não encontrado', 404);
  }
  return product.toJSON();
}

module.exports = { list, getById };
