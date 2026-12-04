const fs = require('fs');
const path = require('path');
const config = require('../config');

const LEVELS = { debug: 10, info: 20, warn: 30, error: 40 };
const minLevel = LEVELS[config.log.level] || LEVELS.debug;

const LOG_DIR = path.resolve(__dirname, '..', '..', 'logs');
const LOG_FILE = path.join(LOG_DIR, 'app.log');

if (config.log.toFile && !fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
}

function write(level, layer, message, meta) {
  if (LEVELS[level] < minLevel) return;

  const entry = {
    timestamp: new Date().toISOString(),
    level: level.toUpperCase(),
    layer,
    message,
    ...(meta && Object.keys(meta).length ? { meta } : {}),
  };

  const line = `[${entry.timestamp}] [${entry.level}] [${layer}] ${message}${
    entry.meta ? ' ' + JSON.stringify(entry.meta) : ''
  }`;

  const out = level === 'error' ? console.error : level === 'warn' ? console.warn : console.log;
  out(line);

  if (config.log.toFile) {
    fs.appendFile(LOG_FILE, JSON.stringify(entry) + '\n', () => {});
  }
}

/**
 * Cria um logger associado a uma camada da aplicação
 * (SERVER, CONTROLLER, MIDDLEWARE, SERVICE, MODEL, REPOSITORY, DATABASE).
 */
function createLogger(layer) {
  return {
    debug: (message, meta) => write('debug', layer, message, meta),
    info: (message, meta) => write('info', layer, message, meta),
    warn: (message, meta) => write('warn', layer, message, meta),
    error: (message, meta) => write('error', layer, message, meta),
  };
}

module.exports = { createLogger };
