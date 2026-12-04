const api = require('../helpers/api');
const { obterToken } = require('../helpers/login');
const { validarResposta } = require('../helpers/schema');
const dados = require('../fixtures/compras.json');

describe('Compras', () => {
  let token;

  before(async () => {
    token = await obterToken();
  });

  describe('POST /purchases', () => {
    const caminho = '/purchases';

    it('CT13 - 201: compra realizada', async () => {
      const resposta = await api().post(caminho).set('Authorization', `Bearer ${token}`).send(dados.compraValida);

      validarResposta(resposta, caminho, 'post', 201);
    });

    it('CT14 - 400: items vazio e forma de pagamento inválida', async () => {
      const resposta = await api().post(caminho).set('Authorization', `Bearer ${token}`).send(dados.compraInvalida);

      validarResposta(resposta, caminho, 'post', 400);
    });

    it('CT15 - 401: sem token', async () => {
      const resposta = await api().post(caminho).send(dados.compraValida);

      validarResposta(resposta, caminho, 'post', 401);
    });

    it('CT16 - 422: estoque insuficiente', async () => {
      const resposta = await api().post(caminho).set('Authorization', `Bearer ${token}`).send(dados.compraEstoqueInsuficiente);

      validarResposta(resposta, caminho, 'post', 422);
    });
  });

  describe('GET /purchases', () => {
    const caminho = '/purchases';

    it('CT17 - 200: compras do usuário logado', async () => {
      const resposta = await api().get(caminho).set('Authorization', `Bearer ${token}`);

      validarResposta(resposta, caminho, 'get', 200);
    });

    it('CT18 - 401: sem token', async () => {
      const resposta = await api().get(caminho);

      validarResposta(resposta, caminho, 'get', 401);
    });
  });

  describe('GET /purchases/{id}', () => {
    const caminho = '/purchases/{id}';

    it('CT19 - 200: compra do próprio usuário', async () => {
      const resposta = await api().get(`/purchases/${dados.idCompraPropria}`).set('Authorization', `Bearer ${token}`);

      validarResposta(resposta, caminho, 'get', 200);
    });

    it('CT20 - 400: ID não numérico', async () => {
      const resposta = await api().get(`/purchases/${dados.idInvalido}`).set('Authorization', `Bearer ${token}`);

      validarResposta(resposta, caminho, 'get', 400);
    });

    it('CT21 - 401: token inválido', async () => {
      const resposta = await api().get(`/purchases/${dados.idCompraPropria}`).set('Authorization', `Bearer ${dados.tokenInvalido}`);

      validarResposta(resposta, caminho, 'get', 401);
    });

    it('CT22 - 404: compra de outro usuário', async () => {
      const resposta = await api().get(`/purchases/${dados.idCompraOutroUsuario}`).set('Authorization', `Bearer ${token}`);

      validarResposta(resposta, caminho, 'get', 404);
    });
  });
});
