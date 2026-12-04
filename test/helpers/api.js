const request = require('supertest');
const { baseUrl } = require('./config');

/** Retorna um cliente HTTP apontando para a URL da API definida no .env. */
module.exports = () => request(baseUrl);
