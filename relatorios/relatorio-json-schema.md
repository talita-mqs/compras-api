# Relatório — Conformidade das respostas com o JSON Schema (Swagger)

- **API:** http://localhost:3000
- **Especificação:** docs/swagger.json (OpenAPI 3.0.3)
- **Execução:** 2026-12-03T00:26:17.583Z
- **Escopo:** apenas verificação do corpo da resposta contra o schema documentado para cada combinação operação (verbo + endpoint) + status code.

## Resumo

| Resultado | Qtde |
|---|---:|
| PASSOU | 20 |
| PASSOU COM ALERTAS | 0 |
| FALHOU | 1 |
| NÃO EXECUTADO | 1 |
| **Total** | **22** |

| ID | Operação | Status esperado | Status recebido | Resultado |
|---|---|---|---|---|
| CT01 | `GET /health` | 200 | 200 | FALHOU |
| CT02 | `GET /health` | 503 | — | NÃO EXECUTADO |
| CT03 | `POST /users/register` | 201 | 201 | PASSOU |
| CT04 | `POST /users/register` | 400 | 400 | PASSOU |
| CT05 | `POST /users/register` | 409 | 409 | PASSOU |
| CT06 | `POST /users/login` | 200 | 200 | PASSOU |
| CT07 | `POST /users/login` | 400 | 400 | PASSOU |
| CT08 | `POST /users/login` | 401 | 401 | PASSOU |
| CT09 | `GET /products` | 200 | 200 | PASSOU |
| CT10 | `GET /products/{id}` | 200 | 200 | PASSOU |
| CT11 | `GET /products/{id}` | 400 | 400 | PASSOU |
| CT12 | `GET /products/{id}` | 404 | 404 | PASSOU |
| CT13 | `POST /purchases` | 201 | 201 | PASSOU |
| CT14 | `POST /purchases` | 400 | 400 | PASSOU |
| CT15 | `POST /purchases` | 401 | 401 | PASSOU |
| CT16 | `POST /purchases` | 422 | 422 | PASSOU |
| CT17 | `GET /purchases` | 200 | 200 | PASSOU |
| CT18 | `GET /purchases` | 401 | 401 | PASSOU |
| CT19 | `GET /purchases/{id}` | 200 | 200 | PASSOU |
| CT20 | `GET /purchases/{id}` | 400 | 400 | PASSOU |
| CT21 | `GET /purchases/{id}` | 401 | 401 | PASSOU |
| CT22 | `GET /purchases/{id}` | 404 | 404 | PASSOU |

## Registro dos testes

---

### CT01 — `GET /health` → 200 — **FALHOU**

**1) Requisição enviada**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/health",
  "headers": {}
}
```

**2) JSON Schema esperado** (API saudável)

_Nenhum schema definido no Swagger para esta resposta._

**3) JSON recebido no corpo da resposta**

Status: `200` · Content-Type: `application/json; charset=utf-8`

```json
{
  "status": "UP",
  "timestamp": "2026-12-03T00:26:17.267Z",
  "uptimeSeconds": 3352,
  "checks": {
    "database": {
      "status": "UP",
      "type": "in-memory",
      "users": 3,
      "products": 8,
      "purchases": 3
    },
    "memory": {
      "rssMB": 42.65,
      "heapUsedMB": 9.89
    }
  }
}
```

**4) Possíveis erros identificados**

- ❌ O Swagger documenta conteúdo JSON para esta resposta, mas não define um schema (apenas exemplo); não há modelo contra o qual validar.

---

### CT02 — `GET /health` → 503 — **NÃO EXECUTADO**

**1) Requisição enviada**

_Não enviada._

**2) JSON Schema esperado** (API com problemas)

_Nenhum schema definido no Swagger para esta resposta._

**3) JSON recebido no corpo da resposta**

_Sem resposta (teste não executado)._

**4) Possíveis erros identificados**

- ❌ Não é possível obter 503 sem derrubar/alterar a API (exigiria técnica adicional fora do escopo).

---

### CT03 — `POST /users/register` → 201 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/users/register",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "name": "Usuario Schema",
    "email": "schema.1796257577111@exemplo.com",
    "password": "123456"
  }
}
```

**2) JSON Schema esperado** (Usuário criado)

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "integer"
    },
    "name": {
      "type": "string"
    },
    "email": {
      "type": "string"
    },
    "createdAt": {
      "type": "string",
      "format": "date-time"
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `201` · Content-Type: `application/json; charset=utf-8`

```json
{
  "id": 4,
  "name": "Usuario Schema",
  "email": "schema.1796257577111@exemplo.com",
  "createdAt": "2026-12-03T00:26:17.332Z"
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT04 — `POST /users/register` → 400 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/users/register",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {}
}
```

**2) JSON Schema esperado** (Dados inválidos)

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `400` · Content-Type: `application/json; charset=utf-8`

```json
{
  "error": "Dados de cadastro inválidos",
  "details": [
    "name é obrigatório e deve ter ao menos 2 caracteres",
    "email é obrigatório e deve ser válido",
    "password é obrigatório e deve ter ao menos 6 caracteres"
  ]
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT05 — `POST /users/register` → 409 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/users/register",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "name": "Maria Silva",
    "email": "maria@email.com",
    "password": "123456"
  }
}
```

**2) JSON Schema esperado** (Email já cadastrado)

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `409` · Content-Type: `application/json; charset=utf-8`

```json
{
  "error": "Email já cadastrado"
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT06 — `POST /users/login` → 200 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/users/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "email": "maria@email.com",
    "password": "123456"
  }
}
```

**2) JSON Schema esperado** (Login realizado)

```json
{
  "type": "object",
  "properties": {
    "token": {
      "type": "string"
    },
    "tokenType": {
      "type": "string"
    },
    "expiresIn": {
      "type": "string"
    },
    "user": {
      "type": "object",
      "properties": {
        "id": {
          "type": "integer"
        },
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string"
        },
        "createdAt": {
          "type": "string",
          "format": "date-time"
        }
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `200` · Content-Type: `application/json; charset=utf-8`

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs…(truncado)",
  "tokenType": "Bearer",
  "expiresIn": "1h",
  "user": {
    "id": 1,
    "name": "Maria Silva",
    "email": "maria@email.com",
    "createdAt": "2026-12-02T23:30:26.065Z"
  }
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT07 — `POST /users/login` → 400 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/users/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {}
}
```

**2) JSON Schema esperado** (Dados inválidos)

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `400` · Content-Type: `application/json; charset=utf-8`

```json
{
  "error": "email e password são obrigatórios"
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT08 — `POST /users/login` → 401 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/users/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "email": "maria@email.com",
    "password": "senhaErrada"
  }
}
```

**2) JSON Schema esperado** (Token ausente, inválido ou expirado)

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `401` · Content-Type: `application/json; charset=utf-8`

```json
{
  "error": "Email ou senha inválidos"
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT09 — `GET /products` → 200 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/products",
  "headers": {}
}
```

**2) JSON Schema esperado** (Lista de produtos)

```json
{
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "id": {
        "type": "integer"
      },
      "name": {
        "type": "string"
      },
      "description": {
        "type": "string"
      },
      "price": {
        "type": "number"
      },
      "stock": {
        "type": "integer"
      },
      "category": {
        "type": "string"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `200` · Content-Type: `application/json; charset=utf-8`

```json
[
  {
    "id": 1,
    "name": "Arroz Integral 5kg",
    "description": "Pacote de arroz integral tipo 1",
    "price": 29.9,
    "stock": 48,
    "category": "Alimentos"
  },
  {
    "id": 2,
    "name": "Feijão Carioca 1kg",
    "description": "Feijão carioca selecionado",
    "price": 8.49,
    "stock": 96,
    "category": "Alimentos"
  },
  {
    "id": 3,
    "name": "Café Torrado 500g",
    "description": "Café torrado e moído tradicional",
    "price": 18.75,
    "stock": 39,
    "category": "Bebidas"
  },
  {
    "id": 4,
    "name": "Leite Integral 1L",
    "description": "Leite UHT integral",
    "price": 5.29,
    "stock": 194,
    "category": "Bebidas"
  },
  {
    "id": 5,
    "name": "Detergente 500ml",
    "description": "Detergente líquido neutro",
    "price": 2.99,
    "stock": 77,
    "category": "Limpeza"
  },
  {
    "id": 6,
    "name": "Sabão em Pó 1kg",
    "description": "Sabão em pó multiação",
    "price": 15.9,
    "stock": 30,
    "category": "Limpeza"
  },
  {
    "id": 7,
    "name": "Papel Higiênico 12un",
    "description": "Papel higiênico folha dupla",
    "price": 21.5,
    "stock": 24,
    "category": "Higiene"
  },
  {
    "id": 8,
    "name": "Creme Dental 90g",
    "description": "Creme dental com flúor",
    "price": 4.79,
    "stock": 5,
    "category": "Higiene"
  }
]
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT10 — `GET /products/{id}` → 200 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/products/1",
  "headers": {}
}
```

**2) JSON Schema esperado** (Produto)

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "integer"
    },
    "name": {
      "type": "string"
    },
    "description": {
      "type": "string"
    },
    "price": {
      "type": "number"
    },
    "stock": {
      "type": "integer"
    },
    "category": {
      "type": "string"
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `200` · Content-Type: `application/json; charset=utf-8`

```json
{
  "id": 1,
  "name": "Arroz Integral 5kg",
  "description": "Pacote de arroz integral tipo 1",
  "price": 29.9,
  "stock": 48,
  "category": "Alimentos"
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT11 — `GET /products/{id}` → 400 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/products/abc",
  "headers": {}
}
```

**2) JSON Schema esperado** (Dados inválidos)

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `400` · Content-Type: `application/json; charset=utf-8`

```json
{
  "error": "Id de produto inválido"
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT12 — `GET /products/{id}` → 404 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/products/99999",
  "headers": {}
}
```

**2) JSON Schema esperado** (Recurso não encontrado)

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `404` · Content-Type: `application/json; charset=utf-8`

```json
{
  "error": "Produto não encontrado"
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT13 — `POST /purchases` → 201 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/purchases",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <token obtido no CT06>"
  },
  "body": {
    "items": [
      {
        "productId": 2,
        "quantity": 1
      }
    ],
    "paymentMethod": "PIX"
  }
}
```

**2) JSON Schema esperado** (Compra realizada)

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "integer"
    },
    "userId": {
      "type": "integer"
    },
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "productId": {
            "type": "integer"
          },
          "productName": {
            "type": "string"
          },
          "unitPrice": {
            "type": "number"
          },
          "quantity": {
            "type": "integer"
          },
          "subtotal": {
            "type": "number"
          }
        }
      }
    },
    "total": {
      "type": "number"
    },
    "paymentMethod": {
      "type": "string"
    },
    "status": {
      "type": "string"
    },
    "createdAt": {
      "type": "string",
      "format": "date-time"
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `201` · Content-Type: `application/json; charset=utf-8`

```json
{
  "id": 4,
  "userId": 1,
  "items": [
    {
      "productId": 2,
      "productName": "Feijão Carioca 1kg",
      "unitPrice": 8.49,
      "quantity": 1,
      "subtotal": 8.49
    }
  ],
  "total": 8.49,
  "paymentMethod": "PIX",
  "status": "CONCLUIDA",
  "createdAt": "2026-12-03T00:26:17.487Z"
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT14 — `POST /purchases` → 400 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/purchases",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <token obtido no CT06>"
  },
  "body": {
    "items": [],
    "paymentMethod": "PIX"
  }
}
```

**2) JSON Schema esperado** (Dados inválidos)

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `400` · Content-Type: `application/json; charset=utf-8`

```json
{
  "error": "Dados da compra inválidos",
  "details": [
    "items é obrigatório e deve conter ao menos um produto"
  ]
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT15 — `POST /purchases` → 401 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/purchases",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "items": [
      {
        "productId": 2,
        "quantity": 1
      }
    ],
    "paymentMethod": "PIX"
  }
}
```

**2) JSON Schema esperado** (Token ausente, inválido ou expirado)

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `401` · Content-Type: `application/json; charset=utf-8`

```json
{
  "error": "Token de autenticação não informado"
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT16 — `POST /purchases` → 422 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/purchases",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <token obtido no CT06>"
  },
  "body": {
    "items": [
      {
        "productId": 8,
        "quantity": 999
      }
    ],
    "paymentMethod": "PIX"
  }
}
```

**2) JSON Schema esperado** (Produto inexistente ou estoque insuficiente)

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `422` · Content-Type: `application/json; charset=utf-8`

```json
{
  "error": "Não foi possível realizar a compra",
  "details": [
    "Estoque insuficiente para \"Creme Dental 90g\" (disponível: 5, solicitado: 999)"
  ]
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT17 — `GET /purchases` → 200 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/purchases",
  "headers": {
    "Authorization": "Bearer <token obtido no CT06>"
  }
}
```

**2) JSON Schema esperado** (Compras do usuário)

```json
{
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "id": {
        "type": "integer"
      },
      "userId": {
        "type": "integer"
      },
      "items": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "productId": {
              "type": "integer"
            },
            "productName": {
              "type": "string"
            },
            "unitPrice": {
              "type": "number"
            },
            "quantity": {
              "type": "integer"
            },
            "subtotal": {
              "type": "number"
            }
          }
        }
      },
      "total": {
        "type": "number"
      },
      "paymentMethod": {
        "type": "string"
      },
      "status": {
        "type": "string"
      },
      "createdAt": {
        "type": "string",
        "format": "date-time"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `200` · Content-Type: `application/json; charset=utf-8`

```json
[
  {
    "id": 1,
    "userId": 1,
    "items": [
      {
        "productId": 1,
        "productName": "Arroz Integral 5kg",
        "unitPrice": 29.9,
        "quantity": 2,
        "subtotal": 59.8
      },
      {
        "productId": 3,
        "productName": "Café Torrado 500g",
        "unitPrice": 18.75,
        "quantity": 1,
        "subtotal": 18.75
      }
    ],
    "total": 78.55,
    "paymentMethod": "PIX",
    "status": "CONCLUIDA",
    "createdAt": "2026-12-02T23:30:26.134Z"
  },
  {
    "id": 2,
    "userId": 1,
    "items": [
      {
        "productId": 5,
        "productName": "Detergente 500ml",
        "unitPrice": 2.99,
        "quantity": 3,
        "subtotal": 8.97
      },
      {
        "productId": 7,
        "productName": "Papel Higiênico 12un",
        "unitPrice": 21.5,
        "quantity": 1,
        "subtotal": 21.5
      }
    ],
    "total": 30.47,
    "paymentMethod": "CARTAO_CREDITO",
    "status": "CONCLUIDA",
    "createdAt": "2026-12-02T23:30:26.134Z"
  },
  {
    "id": 4,
    "userId": 1,
    "items": [
      {
        "productId": 2,
        "productName": "Feijão Carioca 1kg",
        "unitPrice": 8.49,
        "quantity": 1,
        "subtotal": 8.49
      }
    ],
    "total": 8.49,
    "paymentMethod": "PIX",
    "status": "CONCLUIDA",
    "createdAt": "2026-12-03T00:26:17.487Z"
  }
]
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT18 — `GET /purchases` → 401 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/purchases",
  "headers": {}
}
```

**2) JSON Schema esperado** (Token ausente, inválido ou expirado)

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `401` · Content-Type: `application/json; charset=utf-8`

```json
{
  "error": "Token de autenticação não informado"
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT19 — `GET /purchases/{id}` → 200 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/purchases/4",
  "headers": {
    "Authorization": "Bearer <token obtido no CT06>"
  }
}
```

**2) JSON Schema esperado** (Compra)

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "integer"
    },
    "userId": {
      "type": "integer"
    },
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "productId": {
            "type": "integer"
          },
          "productName": {
            "type": "string"
          },
          "unitPrice": {
            "type": "number"
          },
          "quantity": {
            "type": "integer"
          },
          "subtotal": {
            "type": "number"
          }
        }
      }
    },
    "total": {
      "type": "number"
    },
    "paymentMethod": {
      "type": "string"
    },
    "status": {
      "type": "string"
    },
    "createdAt": {
      "type": "string",
      "format": "date-time"
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `200` · Content-Type: `application/json; charset=utf-8`

```json
{
  "id": 4,
  "userId": 1,
  "items": [
    {
      "productId": 2,
      "productName": "Feijão Carioca 1kg",
      "unitPrice": 8.49,
      "quantity": 1,
      "subtotal": 8.49
    }
  ],
  "total": 8.49,
  "paymentMethod": "PIX",
  "status": "CONCLUIDA",
  "createdAt": "2026-12-03T00:26:17.487Z"
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT20 — `GET /purchases/{id}` → 400 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/purchases/abc",
  "headers": {
    "Authorization": "Bearer <token obtido no CT06>"
  }
}
```

**2) JSON Schema esperado** (Dados inválidos)

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `400` · Content-Type: `application/json; charset=utf-8`

```json
{
  "error": "Id de compra inválido"
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT21 — `GET /purchases/{id}` → 401 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/purchases/1",
  "headers": {}
}
```

**2) JSON Schema esperado** (Token ausente, inválido ou expirado)

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `401` · Content-Type: `application/json; charset=utf-8`

```json
{
  "error": "Token de autenticação não informado"
}
```

**4) Possíveis erros identificados**

Nenhum.

---

### CT22 — `GET /purchases/{id}` → 404 — **PASSOU**

**1) Requisição enviada**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/purchases/99999",
  "headers": {
    "Authorization": "Bearer <token obtido no CT06>"
  }
}
```

**2) JSON Schema esperado** (Recurso não encontrado)

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3) JSON recebido no corpo da resposta**

Status: `404` · Content-Type: `application/json; charset=utf-8`

```json
{
  "error": "Compra não encontrada"
}
```

**4) Possíveis erros identificados**

Nenhum.

---

## Observações gerais sobre os schemas do Swagger

Estes pontos não reprovam nenhum teste específico, mas limitam a força da verificação e devem ser considerados ao ler os resultados "PASSOU":

1. **Nenhum schema de resposta declara `required`.** Os schemas `User`, `LoginResponse`, `Product`, `Purchase`, `PurchaseItem` e `Error` só listam `properties`. Pelo JSON Schema, um corpo `{}` seria considerado válido em todas as respostas. Os testes passaram porque os tipos dos campos presentes estão corretos, não porque a presença dos campos seja exigida. Recomenda-se marcar como obrigatórios os campos sempre devolvidos (ex.: `id`, `name`, `email`, `createdAt` em `User`; `token`, `tokenType`, `expiresIn`, `user` em `LoginResponse`; `error` em `Error`).
2. **Nenhum schema declara `additionalProperties: false`.** Campos extras não documentados não invalidariam a resposta pelo schema; o verificador apenas os sinalizaria como alerta. Nesta execução nenhum campo extra foi encontrado.
3. **`GET /health` → 200 não possui schema**, apenas um `example`. Por isso o CT01 foi marcado como falho: não há modelo formal contra o qual validar. O corpo recebido tem a mesma estrutura do exemplo, mas isso não equivale a uma verificação de schema.
4. **`GET /health` → 503 não possui conteúdo documentado** e não pôde ser provocado sem alterar o estado da API (CT02 não executado).
5. **Respostas 500 não estão documentadas** em nenhuma operação, embora a API devolva `{ "error", "requestId" }` nesse caso. Fora do escopo desta execução (não provocado).

## Efeitos colaterais da execução

- CT03 cadastrou um novo usuário (`schema.<timestamp>@exemplo.com`).
- CT13 registrou uma compra para Maria (1× produto 2), reduzindo o estoque desse produto em 1.
- Os dados são em memória: reiniciar a API restaura o estado original.
