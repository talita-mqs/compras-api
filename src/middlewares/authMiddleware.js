const authService = require('../services/authService');
const AppError = require('../utils/AppError');
const { createLogger } = require('../utils/logger');

const logger = createLogger('MIDDLEWARE:Auth');

/** Exige um token JWT no header Authorization: Bearer <token>. */
function authenticate(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    logger.warn('Requisição sem token Bearer', { requestId: req.requestId, path: req.originalUrl });
    return next(new AppError('Token de autenticação não informado', 401));
  }

  try {
    const payload = authService.verifyToken(token);
    req.user = { id: payload.sub, email: payload.email, name: payload.name };
    logger.debug('Usuário autenticado', { requestId: req.requestId, userId: req.user.id });
    return next();
  } catch (err) {
    return next(err);
  }
}

module.exports = authenticate;
