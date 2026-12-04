const api = require('../helpers/api');
const { validarResposta } = require('../helpers/schema');
const dados = require('../fixtures/produtos.json');

describe('Produtos — GET /products', () => {
  it('CT09 - 200: lista de produtos', async () => {
    const resposta = await api().get('/products');

    validarResposta(resposta, '/products', 'get', 200);
  });
});

describe('Produtos — GET /products/{id}', () => {
  const caminho = '/products/{id}';

  it('CT10 - 200: produto existente', async () => {
    const resposta = await api().get(`/products/${dados.idExistente}`);

    validarResposta(resposta, caminho, 'get', 200);
  });

  it('CT11 - 400: ID não numérico', async () => {
    const resposta = await api().get(`/products/${dados.idInvalido}`);

    validarResposta(resposta, caminho, 'get', 400);
  });

  it('CT12 - 404: produto inexistente', async () => {
    const resposta = await api().get(`/products/${dados.idInexistente}`);

    validarResposta(resposta, caminho, 'get', 404);
  });
});
