/**
 * Cart Routes
 * GET /api/cart, POST /api/cart, DELETE /api/cart
 */
const express = require('express');
const router = express.Router();

// Carritos en memoria { email: [items] }
const carts = {};

// ─── Obtener carrito ───
router.get('/', (req, res) => {
  const { user } = req.query;
  if (!user) {
    return res.status(400).json({ error: 'Se requiere el parámetro user' });
  }
  res.json(carts[user] || []);
});

// ─── Añadir/Actualizar item ───
router.post('/', (req, res) => {
  const { user, items, item } = req.body;

  if (!user) {
    return res.status(400).json({ error: 'Se requiere el campo user' });
  }

  // Si se envía un array completo de items (sincronización)
  if (items) {
    carts[user] = items;
    return res.json(carts[user]);
  }

  // Si se envía un solo item
  if (item) {
    if (!carts[user]) carts[user] = [];

    const existingIdx = carts[user].findIndex(
      ci => ci.productId === item.productId && ci.size === item.size
    );

    if (existingIdx >= 0) {
      carts[user][existingIdx].quantity += item.quantity;
    } else {
      carts[user].push(item);
    }

    return res.json(carts[user]);
  }

  res.status(400).json({ error: 'Se requiere items o item' });
});

// ─── Eliminar item o vaciar carrito ───
router.delete('/', (req, res) => {
  const { user, productId, size, clear } = req.query;

  if (!user) {
    return res.status(400).json({ error: 'Se requiere el parámetro user' });
  }

  // Vaciar todo el carrito
  if (clear === 'true') {
    carts[user] = [];
    return res.json({ message: 'Carrito vaciado' });
  }

  // Eliminar un item específico
  if (productId) {
    if (carts[user]) {
      carts[user] = carts[user].filter(
        ci => !(ci.productId === parseInt(productId) && ci.size === (size || ci.size))
      );
    }
    return res.json(carts[user] || []);
  }

  res.status(400).json({ error: 'Se requiere productId o clear=true' });
});

module.exports = router;
