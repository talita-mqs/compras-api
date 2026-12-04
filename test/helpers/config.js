const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env'), quiet: true });

function obrigatoria(nome) {
  const valor = process.env[nome];
  if (!valor) throw new Error(`Variável de ambiente ${nome} não definida no arquivo .env`);
  return valor;
}

module.exports = {
  baseUrl: obrigatoria('BASE_URL'),
  usuario: {
    email: obrigatoria('USER_EMAIL'),
    password: obrigatoria('USER_PASSWORD'),
  },
};
