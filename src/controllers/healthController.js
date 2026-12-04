const { Router } = require('express');
const { db } = require('../database/inMemoryDb');
const { createLogger } = require('../utils/logger');

const logger = createLogger('CONTROLLER:Health');
const router = Router();

// GET /health - verifica se a API está de pé e saudável
router.get('/health', (req, res) => {
  const memory = process.memoryUsage();
  const databaseOk = Array.isArray(db.users) && Array.isArray(db.products) && Array.isArray(db.purchases);

  const body = {
    status: databaseOk ? 'UP' : 'DOWN',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
    checks: {
      database: {
        status: databaseOk ? 'UP' : 'DOWN',
        type: 'in-memory',
        users: db.users.length,
        products: db.products.length,
        purchases: db.purchases.length,
      },
      memory: {
        rssMB: Math.round((memory.rss / 1024 / 1024) * 100) / 100,
        heapUsedMB: Math.round((memory.heapUsed / 1024 / 1024) * 100) / 100,
      },
    },
  };

  logger.debug('Health check executado', { requestId: req.requestId, status: body.status });
  res.status(databaseOk ? 200 : 503).json(body);
});

module.exports = router;
