/**
 * Newsletter Route
 * POST /api/newsletter — Registra suscripción al newsletter
 */
const express = require('express');
const router = express.Router();

// Suscriptores en memoria
const subscribers = [];

router.post('/', (req, res) => {
  const { email, name } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'El email es obligatorio' });
  }

  // Verificar si ya está suscrito
  if (subscribers.find(s => s.email === email)) {
    return res.status(409).json({ error: 'Este email ya está suscrito al newsletter' });
  }

  subscribers.push({ email, name: name || '', subscribedAt: new Date().toISOString() });
  console.log(`📬 Nueva suscripción: ${email}`);

  res.json({ message: '¡Te has suscrito correctamente al newsletter de ShoeVault!' });
});

module.exports = router;
