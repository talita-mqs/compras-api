const api = require('../helpers/api');
const { validarResposta } = require('../helpers/schema');
const { usuario } = require('../helpers/config');
const dados = require('../fixtures/usuarios.json');

describe('Usuários — POST /users/register', () => {
  const caminho = '/users/register';

  it('CT03 - 201: usuário criado com email novo', async () => {
    const { emailPrefixo, emailDominio, ...cadastro } = dados.cadastroValido;
    const email = `${emailPrefixo}.${Date.now()}@${emailDominio}`;

    const resposta = await api().post(caminho).send({ ...cadastro, email });

    validarResposta(resposta, caminho, 'post', 201);
  });

  it('CT04 - 400: corpo inválido', async () => {
    const resposta = await api().post(caminho).send(dados.cadastroInvalido);

    validarResposta(resposta, caminho, 'post', 400);
  });

  it('CT05 - 409: email já cadastrado', async () => {
    const resposta = await api().post(caminho).send({ ...dados.cadastroEmailExistente, email: usuario.email });

    validarResposta(resposta, caminho, 'post', 409);
  });
});
