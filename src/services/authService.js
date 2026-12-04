const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config');
const userRepository = require('../repositories/userRepository');
const AppError = require('../utils/AppError');
const { createLogger } = require('../utils/logger');

const logger = createLogger('SERVICE:Auth');

function generateToken(user) {
  return jwt.sign({ sub: user.id, email: user.email, name: user.name }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  });
}

function verifyToken(token) {
  try {
    return jwt.verify(token, config.jwt.secret);
  } catch (err) {
    logger.warn('Token JWT inválido ou expirado', { reason: err.message });
    throw new AppError('Token inválido ou expirado', 401);
  }
}

async function login({ email, password }) {
  logger.info('Tentativa de login', { email });

  if (!email || !password) {
    logger.warn('Login sem email ou senha', { email });
    throw new AppError('email e password são obrigatórios', 400);
  }

  const user = userRepository.findByEmail(email);
  const passwordOk = user ? await bcrypt.compare(password, user.passwordHash) : false;

  if (!passwordOk) {
    logger.warn('Credenciais inválidas', { email });
    throw new AppError('Email ou senha inválidos', 401);
  }

  const token = generateToken(user);
  logger.info('Login realizado com sucesso', { userId: user.id });

  return { token, tokenType: 'Bearer', expiresIn: config.jwt.expiresIn, user: user.toJSON() };
}

module.exports = { login, generateToken, verifyToken };
