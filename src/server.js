const express = require('express');
const swaggerUi = require('swagger-ui-express');
const config = require('./config');
const swaggerDocument = require('../docs/swagger.json');
const requestLogger = require('./middlewares/requestLogger');
const { notFound, errorHandler } = require('./middlewares/errorHandler');
const healthController = require('./controllers/healthController');
const userController = require('./controllers/userController');
const productController = require('./controllers/productController');
const purchaseController = require('./controllers/purchaseController');
const { createLogger } = require('./utils/logger');

const logger = createLogger('SERVER');

const app = express();

app.use(express.json());
app.use(requestLogger);

// Documentação Swagger
app.get('/swagger.json', (req, res) => res.json(swaggerDocument));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, { customSiteTitle: 'Compras API - Docs' }));

// Controllers (cada um registra suas próprias rotas e verbos)
app.use(healthController);
app.use(userController);
app.use(productController);
app.use(purchaseController);

app.use(notFound);
app.use(errorHandler);

if (require.main === module) {
  app.listen(config.port, () => {
    logger.info(`Compras API rodando em http://localhost:${config.port}`);
    logger.info(`Swagger disponível em http://localhost:${config.port}/api-docs`);
    logger.info(`Health check em http://localhost:${config.port}/health`);
  });

  process.on('unhandledRejection', (reason) => {
    logger.error('Promise rejeitada sem tratamento', { reason: String(reason) });
  });
  process.on('uncaughtException', (err) => {
    logger.error('Exceção não capturada', { message: err.message, stack: err.stack });
    process.exit(1);
  });
}

module.exports = app;
