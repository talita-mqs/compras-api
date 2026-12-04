const crypto = require('crypto');
const { createLogger } = require('../utils/logger');

const logger = createLogger('MIDDLEWARE:Request');

/**
 * Atribui um requestId a cada requisição (devolvido no header X-Request-Id)
 * e registra entrada e saída com status e duração.
 */
function requestLogger(req, res, next) {
  req.requestId = req.headers['x-request-id'] || crypto.randomUUID();
  res.setHeader('X-Request-Id', req.requestId);

  const start = process.hrtime.bigint();
  logger.info('Requisição recebida', { requestId: req.requestId, method: req.method, path: req.originalUrl });

  res.on('finish', () => {
    const durationMs = Number(process.hrtime.bigint() - start) / 1e6;
    const meta = {
      requestId: req.requestId,
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      durationMs: Math.round(durationMs * 100) / 100,
    };
    if (res.statusCode >= 500) logger.error('Requisição finalizada', meta);
    else if (res.statusCode >= 400) logger.warn('Requisição finalizada', meta);
    else logger.info('Requisição finalizada', meta);
  });

  next();
}

module.exports = requestLogger;
