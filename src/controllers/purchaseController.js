const { Router } = require('express');
const authenticate = require('../middlewares/authMiddleware');
const purchaseService = require('../services/purchaseService');
const { createLogger } = require('../utils/logger');

const logger = createLogger('CONTROLLER:Purchase');
const router = Router();

// POST /purchases - realiza uma compra (autenticado)
router.post('/purchases', authenticate, (req, res, next) => {
  try {
    logger.info('POST /purchases', { requestId: req.requestId, userId: req.user.id });
    const purchase = purchaseService.create(req.user.id, req.body || {});
    res.status(201).json(purchase);
  } catch (err) {
    next(err);
  }
});

// GET /purchases - lista as compras do usuário logado (autenticado)
router.get('/purchases', authenticate, (req, res, next) => {
  try {
    logger.info('GET /purchases', { requestId: req.requestId, userId: req.user.id });
    res.status(200).json(purchaseService.listByUser(req.user.id));
  } catch (err) {
    next(err);
  }
});

// GET /purchases/:id - detalha uma compra do usuário logado (autenticado)
router.get('/purchases/:id', authenticate, (req, res, next) => {
  try {
    logger.info('GET /purchases/:id', { requestId: req.requestId, userId: req.user.id, id: req.params.id });
    res.status(200).json(purchaseService.getById(req.user.id, req.params.id));
  } catch (err) {
    next(err);
  }
});

module.exports = router;
