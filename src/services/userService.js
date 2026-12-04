const bcrypt = require('bcryptjs');
const User = require('../models/User');
const userRepository = require('../repositories/userRepository');
const AppError = require('../utils/AppError');
const { createLogger } = require('../utils/logger');

const logger = createLogger('SERVICE:User');

async function register({ name, email, password }) {
  logger.info('Iniciando cadastro de usuário', { email });

  User.validateRegistration({ name, email, password });

  if (userRepository.findByEmail(email)) {
    logger.warn('Email já cadastrado', { email });
    throw new AppError('Email já cadastrado', 409);
  }

  const passwordHash = await bcrypt.hash(password, 8);
  const user = userRepository.create({ name: name.trim(), email: email.toLowerCase(), passwordHash });

  logger.info('Usuário cadastrado com sucesso', { userId: user.id });
  return user.toJSON();
}

module.exports = { register };
