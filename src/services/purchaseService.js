const Purchase = require('../models/Purchase');
const productRepository = require('../repositories/productRepository');
const purchaseRepository = require('../repositories/purchaseRepository');
const { round2 } = require('../database/inMemoryDb');
const AppError = require('../utils/AppError');
const { createLogger } = require('../utils/logger');

const logger = createLogger('SERVICE:Purchase');

/**
 * Realiza uma compra: valida os itens, confere estoque de todos os produtos
 * antes de alterar qualquer coisa, calcula o total, baixa o estoque e persiste.
 */
function create(userId, { items, paymentMethod }) {
  logger.info('Iniciando realização de compra', { userId, itemCount: Array.isArray(items) ? items.length : 0 });

  Purchase.validateRequest({ items, paymentMethod });

  const errors = [];
  const resolved = items.map(({ productId, quantity }) => {
    const product = productRepository.findById(productId);
    if (!product) {
      errors.push(`Produto ${productId} não encontrado`);
      return null;
    }
    if (!product.hasStock(quantity)) {
      errors.push(`Estoque insuficiente para "${product.name}" (disponível: ${product.stock}, solicitado: ${quantity})`);
      return null;
    }
    return { product, quantity };
  });

  if (errors.length) {
    logger.warn('Compra recusada', { userId, errors });
    throw new AppError('Não foi possível realizar a compra', 422, errors);
  }

  const purchaseItems = resolved.map(({ product, quantity }) => {
    productRepository.decreaseStock(product.id, quantity);
    return {
      productId: product.id,
      productName: product.name,
      unitPrice: product.price,
      quantity,
      subtotal: round2(product.price * quantity),
    };
  });

  const total = round2(purchaseItems.reduce((sum, i) => sum + i.subtotal, 0));
  const purchase = purchaseRepository.create({ userId, items: purchaseItems, total, paymentMethod });

  logger.info('Compra realizada com sucesso', { purchaseId: purchase.id, userId, total });
  return purchase.toJSON();
}

function listByUser(userId) {
  const purchases = purchaseRepository.findByUserId(userId);
  logger.info('Compras do usuário listadas', { userId, count: purchases.length });
  return purchases.map((p) => p.toJSON());
}

function getById(userId, id) {
  const purchaseId = Number(id);
  if (!Number.isInteger(purchaseId) || purchaseId <= 0) {
    logger.warn('Id de compra inválido', { id });
    throw new AppError('Id de compra inválido', 400);
  }

  const purchase = purchaseRepository.findById(purchaseId);
  // Compras de outros usuários são tratadas como inexistentes para não vazar informação.
  if (!purchase || purchase.userId !== userId) {
    logger.warn('Compra não encontrada para o usuário', { purchaseId, userId });
    throw new AppError('Compra não encontrada', 404);
  }
  return purchase.toJSON();
}

module.exports = { create, listByUser, getById };
