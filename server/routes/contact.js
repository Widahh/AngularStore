/**
 * Contact Route
 * POST /api/contact
 */
const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Nombre, email y mensaje son obligatorios' });
  }

  // Simular procesamiento
  console.log(`📧 Nuevo contacto: ${name} (${email}) - ${subject}`);
  res.json({ message: 'Mensaje enviado correctamente. Te responderemos lo antes posible.' });
});

module.exports = router;
