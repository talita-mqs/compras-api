const AppError = require('../utils/AppError');
const { createLogger } = require('../utils/logger');

const logger = createLogger('MODEL:Purchase');

const PAYMENT_METHODS = ['PIX', 'CARTAO_CREDITO', 'CARTAO_DEBITO', 'BOLETO'];

class Purchase {
  constructor({ id, userId, items, total, paymentMethod, status, createdAt }) {
    this.id = id;
    this.userId = userId;
    this.items = items; // [{ productId, productName, unitPrice, quantity, subtotal }]
    this.total = total;
    this.paymentMethod = paymentMethod;
    this.status = status || 'CONCLUIDA';
    this.createdAt = createdAt || new Date().toISOString();
  }

  static get PAYMENT_METHODS() {
    return PAYMENT_METHODS;
  }

  /** Valida o corpo de uma nova compra: { items: [{ productId, quantity }], paymentMethod }. */
  static validateRequest({ items, paymentMethod }) {
    const errors = [];

    if (!Array.isArray(items) || items.length === 0) {
      errors.push('items é obrigatório e deve conter ao menos um produto');
    } else {
      items.forEach((item, index) => {
        if (!item || !Number.isInteger(item.productId) || item.productId <= 0) {
          errors.push(`items[${index}].productId deve ser um inteiro positivo`);
        }
        if (!item || !Number.isInteger(item.quantity) || item.quantity <= 0) {
          errors.push(`items[${index}].quantity deve ser um inteiro positivo`);
        }
      });

      const ids = items.map((i) => i && i.productId);
      if (new Set(ids).size !== ids.length) {
        errors.push('items não pode conter o mesmo productId mais de uma vez');
      }
    }

    if (!PAYMENT_METHODS.includes(paymentMethod)) {
      errors.push(`paymentMethod deve ser um de: ${PAYMENT_METHODS.join(', ')}`);
    }

    if (errors.length) {
      logger.warn('Validação da compra falhou', { errors });
      throw new AppError('Dados da compra inválidos', 400, errors);
    }
    logger.debug('Dados da compra válidos', { itemCount: items.length, paymentMethod });
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      items: this.items,
      total: this.total,
      paymentMethod: this.paymentMethod,
      status: this.status,
      createdAt: this.createdAt,
    };
  }
}

module.exports = Purchase;
