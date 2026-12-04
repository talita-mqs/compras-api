const { Router } = require('express');
const userService = require('../services/userService');
const authService = require('../services/authService');
const { createLogger } = require('../utils/logger');

const logger = createLogger('CONTROLLER:User');
const router = Router();

// POST /users/register - cadastro de usuário
router.post('/users/register', async (req, res, next) => {
  try {
    logger.info('POST /users/register', { requestId: req.requestId, email: req.body && req.body.email });
    const user = await userService.register(req.body || {});
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
});

// POST /users/login - login de usuário (retorna token JWT)
router.post('/users/login', async (req, res, next) => {
  try {
    logger.info('POST /users/login', { requestId: req.requestId, email: req.body && req.body.email });
    const result = await authService.login(req.body || {});
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
