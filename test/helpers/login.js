const { expect } = require('chai');
const api = require('./api');
const { usuario } = require('./config');

/**
 * Faz login e devolve o token JWT.
 * Sem parâmetros, usa as credenciais do usuário de teste definidas no .env.
 */
async function obterToken(email = usuario.email, password = usuario.password) {
  const resposta = await api().post('/users/login').send({ email, password });
  expect(resposta.status, 'login deveria retornar 200').to.equal(200);
  return resposta.body.token;
}

module.exports = { obterToken };
