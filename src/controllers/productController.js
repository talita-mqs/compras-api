const { Router } = require('express');
const productService = require('../services/productService');
const { createLogger } = require('../utils/logger');

const logger = createLogger('CONTROLLER:Product');
const router = Router();

// GET /products - lista produtos (filtro opcional ?category=)
router.get('/products', (req, res, next) => {
  try {
    logger.info('GET /products', { requestId: req.requestId, query: req.query });
    res.status(200).json(productService.list({ category: req.query.category }));
  } catch (err) {
    next(err);
  }
});

// GET /products/:id - detalha um produto
router.get('/products/:id', (req, res, next) => {
  try {
    logger.info('GET /products/:id', { requestId: req.requestId, id: req.params.id });
    res.status(200).json(productService.getById(req.params.id));
  } catch (err) {
    next(err);
  }
});

module.exports = router;
