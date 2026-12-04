const bcrypt = require('bcryptjs');
const { createLogger } = require('../utils/logger');

const logger = createLogger('DATABASE');

/**
 * Banco de dados em memória. Os dados são reiniciados a cada start da aplicação.
 * Contém usuários, produtos e compras de teste (seed).
 */
const db = {
  users: [],
  products: [],
  purchases: [],
  sequences: { users: 0, products: 0, purchases: 0 },
};

function nextId(table) {
  db.sequences[table] += 1;
  return db.sequences[table];
}

function round2(value) {
  return Math.round(value * 100) / 100;
}

function seed() {
  const usersSeed = [
    { name: 'Maria Silva', email: 'maria@email.com', password: '123456' },
    { name: 'João Souza', email: 'joao@email.com', password: '123456' },
    { name: 'Ana Costa', email: 'ana@email.com', password: '123456' },
  ];

  usersSeed.forEach((u) => {
    db.users.push({
      id: nextId('users'),
      name: u.name,
      email: u.email,
      passwordHash: bcrypt.hashSync(u.password, 8),
      createdAt: new Date().toISOString(),
    });
  });

  const productsSeed = [
    { name: 'Arroz Integral 5kg', description: 'Pacote de arroz integral tipo 1', price: 29.9, stock: 50, category: 'Alimentos' },
    { name: 'Feijão Carioca 1kg', description: 'Feijão carioca selecionado', price: 8.49, stock: 100, category: 'Alimentos' },
    { name: 'Café Torrado 500g', description: 'Café torrado e moído tradicional', price: 18.75, stock: 40, category: 'Bebidas' },
    { name: 'Leite Integral 1L', description: 'Leite UHT integral', price: 5.29, stock: 200, category: 'Bebidas' },
    { name: 'Detergente 500ml', description: 'Detergente líquido neutro', price: 2.99, stock: 80, category: 'Limpeza' },
    { name: 'Sabão em Pó 1kg', description: 'Sabão em pó multiação', price: 15.9, stock: 30, category: 'Limpeza' },
    { name: 'Papel Higiênico 12un', description: 'Papel higiênico folha dupla', price: 21.5, stock: 25, category: 'Higiene' },
    { name: 'Creme Dental 90g', description: 'Creme dental com flúor', price: 4.79, stock: 5, category: 'Higiene' },
  ];

  productsSeed.forEach((p) => db.products.push({ id: nextId('products'), ...p }));

  const purchasesSeed = [
    { userId: 1, paymentMethod: 'PIX', items: [{ productId: 1, quantity: 2 }, { productId: 3, quantity: 1 }] },
    { userId: 1, paymentMethod: 'CARTAO_CREDITO', items: [{ productId: 5, quantity: 3 }, { productId: 7, quantity: 1 }] },
    { userId: 2, paymentMethod: 'BOLETO', items: [{ productId: 2, quantity: 4 }, { productId: 4, quantity: 6 }] },
  ];

  purchasesSeed.forEach((purchase) => {
    const items = purchase.items.map(({ productId, quantity }) => {
      const product = db.products.find((p) => p.id === productId);
      product.stock -= quantity;
      return {
        productId,
        productName: product.name,
        unitPrice: product.price,
        quantity,
        subtotal: round2(product.price * quantity),
      };
    });
    db.purchases.push({
      id: nextId('purchases'),
      userId: purchase.userId,
      items,
      total: round2(items.reduce((sum, i) => sum + i.subtotal, 0)),
      paymentMethod: purchase.paymentMethod,
      status: 'CONCLUIDA',
      createdAt: new Date().toISOString(),
    });
  });

  logger.info('Banco em memória inicializado com dados de teste', {
    users: db.users.length,
    products: db.products.length,
    purchases: db.purchases.length,
  });
}

seed();

module.exports = { db, nextId, round2 };
