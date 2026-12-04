const api = require('../helpers/api');
const { validarResposta } = require('../helpers/schema');
const { usuario } = require('../helpers/config');
const dados = require('../fixtures/usuarios.json');

describe('Usuários — POST /users/login', () => {
  const caminho = '/users/login';

  it('CT06 - 200: login com credenciais válidas', async () => {
    const resposta = await api().post(caminho).send({ email: usuario.email, password: usuario.password });

    validarResposta(resposta, caminho, 'post', 200);
  });

  it('CT07 - 400: corpo sem senha', async () => {
    const resposta = await api().post(caminho).send({ email: usuario.email });

    validarResposta(resposta, caminho, 'post', 400);
  });

  it('CT08 - 401: senha incorreta', async () => {
    const resposta = await api().post(caminho).send({ email: usuario.email, password: dados.senhaIncorreta });

    validarResposta(resposta, caminho, 'post', 401);
  });
});
