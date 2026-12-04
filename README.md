# Compras API

## Descrição

API REST em JavaScript (Node.js + Express) para controle de compras. Uma **compra** é uma lista de produtos e suas quantidades que o usuário paga para levar para casa.

Principais características:

- Autenticação com **tokens JWT** (`Authorization: Bearer <token>`)
- **Banco de dados em memória** — nada para instalar; os dados de teste são recriados a cada inicialização
- Arquitetura em camadas: **Server → Controllers → Middlewares → Services → Models → Repositories**
- Rotas e verbos registrados diretamente nos controllers
- Documentação **Swagger (OpenAPI 3)** renderizada em `/api-docs`
- **Logs por camada** no console e em `logs/app.log` (JSON por linha)
- Endpoint **`/health`** para verificar se a API está de pé

### Estrutura

```
compras-api/
├── docs/
│   └── swagger.json            # Especificação OpenAPI
├── logs/                       # Gerado em tempo de execução (app.log)
├── src/
│   ├── server.js               # Server: cria o app, registra middlewares, controllers e Swagger
│   ├── config/                 # Configurações (porta, JWT, log)
│   ├── controllers/            # Rotas + verbos + tratamento HTTP
│   ├── middlewares/            # Autenticação JWT, log de requisições, erros
│   ├── services/               # Regras de negócio
│   ├── models/                 # Entidades e validações
│   ├── repositories/           # Acesso aos dados
│   ├── database/inMemoryDb.js  # Banco em memória + dados de teste (seed)
│   └── utils/                  # Logger e AppError
└── package.json
```

## Como instalar

Pré-requisito: **Node.js 18+**.

```powershell
cd compras-api
npm install
npm start
```

Para desenvolvimento com recarga automática:

```powershell
npm run dev
```

### Variáveis de ambiente (opcionais)

| Variável         | Padrão                    | Descrição                                   |
|------------------|---------------------------|---------------------------------------------|
| `PORT`           | `3000`                    | Porta HTTP                                  |
| `JWT_SECRET`     | `compras-api-segredo-dev` | Segredo usado para assinar os tokens        |
| `JWT_EXPIRES_IN` | `1h`                      | Validade do token                           |
| `LOG_LEVEL`      | `debug`                   | `debug`, `info`, `warn` ou `error`          |
| `LOG_TO_FILE`    | `true`                    | `false` para não gravar `logs/app.log`      |

## Endpoints

| Método | Rota                | Autenticação | Descrição                                         |
|--------|---------------------|:------------:|---------------------------------------------------|
| GET    | `/health`           | —            | Saúde da API (status, uptime, banco, memória)     |
| POST   | `/users/register`   | —            | Cadastro de usuário                               |
| POST   | `/users/login`      | —            | Login; retorna o token JWT                        |
| GET    | `/products`         | —            | Lista produtos (filtro opcional `?category=`)     |
| GET    | `/products/:id`     | —            | Detalha um produto                                |
| POST   | `/purchases`        | JWT          | Realiza uma compra                                |
| GET    | `/purchases`        | JWT          | Lista as compras do usuário logado                |
| GET    | `/purchases/:id`    | JWT          | Detalha uma compra do usuário logado              |
| GET    | `/api-docs`         | —            | Swagger UI                                        |
| GET    | `/swagger.json`     | —            | Especificação OpenAPI em JSON                     |

### Exemplos

**Cadastro**

```http
POST /users/register
Content-Type: application/json

{ "name": "Carlos Lima", "email": "carlos@email.com", "password": "123456" }
```

**Login**

```http
POST /users/login
Content-Type: application/json

{ "email": "maria@email.com", "password": "123456" }
```

Resposta: `{ "token": "...", "tokenType": "Bearer", "expiresIn": "1h", "user": { ... } }`

**Realizar compra**

```http
POST /purchases
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 4, "quantity": 3 }
  ],
  "paymentMethod": "PIX"
}
```

Formas de pagamento aceitas: `PIX`, `CARTAO_CREDITO`, `CARTAO_DEBITO`, `BOLETO`.

Regras da compra:

- `items` precisa ter ao menos um item; `productId` e `quantity` devem ser inteiros positivos, sem produtos repetidos.
- Todos os produtos precisam existir e ter estoque suficiente. Se algum item falhar, a compra é recusada (`422`) e **nenhum estoque é alterado**.
- O preço unitário é sempre o do catálogo; o total é calculado pela API.
- O usuário só enxerga as próprias compras (compra de outro usuário retorna `404`).

### Códigos de resposta

| Código | Quando                                                      |
|--------|-------------------------------------------------------------|
| 200    | Sucesso                                                     |
| 201    | Recurso criado (usuário ou compra)                          |
| 400    | Dados inválidos ou JSON malformado                          |
| 401    | Token ausente/inválido/expirado ou credenciais inválidas    |
| 404    | Recurso ou rota não encontrada                              |
| 409    | Email já cadastrado                                         |
| 422    | Produto inexistente ou estoque insuficiente                 |
| 500    | Erro interno (a resposta traz o `requestId` para investigação) |

## Dados de teste

> Os dados de teste ficam documentados **apenas neste README**. O Swagger usa somente exemplos genéricos (como `usuario@exemplo.com`) e não expõe usuários, senhas, produtos ou compras de teste.

### Usuários (senha de todos: `123456`)

| ID | Nome        | Email             |
|----|-------------|-------------------|
| 1  | Maria Silva | maria@email.com   |
| 2  | João Souza  | joao@email.com    |
| 3  | Ana Costa   | ana@email.com     |

### Produtos

Estoque inicial antes das compras de teste (as compras de teste já baixam parte dele):

| ID | Nome                  | Categoria | Preço (R$) | Estoque |
|----|-----------------------|-----------|-----------:|--------:|
| 1  | Arroz Integral 5kg    | Alimentos |      29,90 |      50 |
| 2  | Feijão Carioca 1kg    | Alimentos |       8,49 |     100 |
| 3  | Café Torrado 500g     | Bebidas   |      18,75 |      40 |
| 4  | Leite Integral 1L     | Bebidas   |       5,29 |     200 |
| 5  | Detergente 500ml      | Limpeza   |       2,99 |      80 |
| 6  | Sabão em Pó 1kg       | Limpeza   |      15,90 |      30 |
| 7  | Papel Higiênico 12un  | Higiene   |      21,50 |      25 |
| 8  | Creme Dental 90g      | Higiene   |       4,79 |       5 |

O produto **8** tem estoque baixo de propósito, para testar o cenário de estoque insuficiente.

### Compras

| ID | Usuário | Itens                                        | Pagamento       | Total (R$) |
|----|---------|----------------------------------------------|-----------------|-----------:|
| 1  | Maria   | 2× Arroz Integral, 1× Café Torrado           | PIX             |      78,55 |
| 2  | Maria   | 3× Detergente, 1× Papel Higiênico            | CARTAO_CREDITO  |      30,47 |
| 3  | João    | 4× Feijão Carioca, 6× Leite Integral         | BOLETO          |      65,70 |

Ana (ID 3) não tem compras, útil para testar lista vazia.

## Logs

Cada camada registra eventos com o seu rótulo, por exemplo:

```
[2026-12-01T12:00:00.000Z] [INFO] [MIDDLEWARE:Request] Requisição recebida {"requestId":"…","method":"POST","path":"/purchases"}
[2026-12-01T12:00:00.002Z] [INFO] [CONTROLLER:Purchase] POST /purchases {"requestId":"…","userId":1}
[2026-12-01T12:00:00.003Z] [INFO] [SERVICE:Purchase] Iniciando realização de compra {"userId":1,"itemCount":2}
[2026-12-01T12:00:00.003Z] [INFO] [REPOSITORY:Product] Estoque atualizado {"productId":1,"before":48,"after":46,"quantity":2}
```

Rótulos usados: `SERVER`, `DATABASE`, `MIDDLEWARE:*`, `CONTROLLER:*`, `SERVICE:*`, `MODEL:*`, `REPOSITORY:*`.

- Console: formato legível acima.
- Arquivo `logs/app.log`: um JSON por linha (fácil de filtrar com `grep`/`jq`).
- Toda resposta traz o header `X-Request-Id`; use-o para achar todos os logs de uma requisição.

## URLs importantes

Com a API rodando localmente:

- API: http://localhost:3000
- Swagger UI: http://localhost:3000/api-docs
- OpenAPI JSON: http://localhost:3000/swagger.json
- Health check: http://localhost:3000/health

## Notas finais

- Os dados ficam só na memória: reiniciar a API volta tudo para os dados de teste.
- O segredo JWT padrão serve apenas para desenvolvimento; defina `JWT_SECRET` em qualquer outro ambiente.
- As senhas são armazenadas com hash `bcrypt`, nunca em texto puro.
- O Swagger não contém dados de teste; consulte a seção [Dados de teste](#dados-de-teste) deste README.
- Testes automatizados ainda não foram criados (ficarão para uma etapa posterior).
