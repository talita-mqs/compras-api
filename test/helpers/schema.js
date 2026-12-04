const path = require('path');
const { expect } = require('chai');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');
const swagger = require('../../docs/swagger.json');

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);

function resolverRef(ref) {
  return ref.replace(/^#\//, '').split('/').reduce((obj, chave) => obj[chave], swagger);
}

/** Resolve recursivamente os $ref do Swagger, devolvendo um JSON Schema autocontido. */
function resolver(no) {
  if (Array.isArray(no)) return no.map(resolver);
  if (no && typeof no === 'object') {
    if (no.$ref) return resolver(resolverRef(no.$ref));
    const saida = {};
    for (const [chave, valor] of Object.entries(no)) {
      if (chave !== 'example') saida[chave] = resolver(valor);
    }
    return saida;
  }
  return no;
}

/** Obtém do Swagger o JSON Schema da resposta de uma operação + status code. */
function schemaDaResposta(caminho, metodo, status) {
  const operacao = swagger.paths[caminho]?.[metodo.toLowerCase()];
  if (!operacao) throw new Error(`Operação ${metodo.toUpperCase()} ${caminho} não existe no Swagger`);
  const resposta = resolver(operacao.responses[String(status)]);
  const schema = resposta?.content?.['application/json']?.schema;
  if (!schema) throw new Error(`Swagger não define schema para ${metodo.toUpperCase()} ${caminho} → ${status}`);
  return schema;
}

/** Carrega um schema complementar de test/fixtures/schemas. */
function schemaDoArquivo(nome) {
  return require(path.resolve(__dirname, '../fixtures/schemas', `${nome}.json`));
}

/** Asserção Chai: o corpo precisa estar em conformidade com o schema. */
function validarSchema(corpo, schema) {
  const validar = ajv.compile(schema);
  const valido = validar(corpo);
  const erros = (validar.errors || []).map(e => `${e.instancePath || '$'} ${e.message}`).join('; ');
  expect(valido, `Resposta fora do JSON Schema: ${erros}`).to.be.true;
}

/** Atalho: verifica o status code e valida o corpo contra o schema do Swagger. */
function validarResposta(resposta, caminho, metodo, status) {
  expect(resposta.status, 'status code').to.equal(status);
  expect(resposta.headers['content-type']).to.match(/application\/json/);
  validarSchema(resposta.body, schemaDaResposta(caminho, metodo, status));
}

module.exports = { schemaDaResposta, schemaDoArquivo, validarSchema, validarResposta };
