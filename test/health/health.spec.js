const api = require('../helpers/api');
const { expect } = require('chai');
const { schemaDoArquivo, validarSchema } = require('../helpers/schema');

describe('Health — GET /health', () => {
  it('CT01 - 200: resposta em conformidade com o schema (derivado do example do Swagger)', async () => {
    const resposta = await api().get('/health');

    expect(resposta.status).to.equal(200);
    validarSchema(resposta.body, schemaDoArquivo('health'));
  });

  // Pendente: provocar 503 exige degradar o servidor; o Swagger também não documenta corpo para essa resposta.
  it('CT02 - 503: API com problemas');
});
