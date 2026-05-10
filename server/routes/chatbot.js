/**
 * Chatbot Route
 * POST /api/chatbot — Responde mensajes con respuestas predefinidas
 */
const express = require('express');
const router = express.Router();

/** Respuestas predefinidas basadas en keywords */
const RESPONSES = [
  { keywords: ['envío', 'envio', 'entrega'], reply: 'Ofrecemos envío gratuito en pedidos superiores a 50€. El tiempo de entrega es de 2-5 días laborables.' },
  { keywords: ['devol'],                     reply: 'Aceptamos devoluciones en los 30 días posteriores a la compra. El producto debe estar sin usar y en su embalaje original.' },
  { keywords: ['talla', 'tamaño', 'número'], reply: 'Te recomendamos consultar nuestra guía de tallas en cada producto. Si tienes dudas, elige media talla más.' },
  { keywords: ['pago', 'tarjeta', 'paypal'], reply: 'Aceptamos Visa, Mastercard, PayPal y transferencia bancaria. Todos los pagos son seguros y encriptados.' },
  { keywords: ['descuento', 'oferta', 'cupón', 'código'], reply: '¡Usa el código SNEAK5 en el checkout para obtener un 5% de descuento en tu compra!' },
  { keywords: ['horario', 'hora', 'abierto'], reply: 'Nuestra tienda online está disponible 24/7. El servicio de atención al cliente funciona de lunes a viernes de 9:00 a 18:00.' },
  { keywords: ['hola', 'buenas', 'hey'],     reply: '¡Hola! ¿En qué puedo ayudarte hoy? Puedo informarte sobre envíos, devoluciones, tallas, pagos y mucho más.' },
  { keywords: ['gracias'],                    reply: '¡De nada! Si necesitas algo más, no dudes en preguntar. 😊' },
];

const DEFAULT_REPLY = 'Gracias por tu mensaje. Para consultas más específicas, puedes visitar nuestra sección de contacto o enviar un email a info@shoevault.com.';

router.post('/', (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'El mensaje es obligatorio' });
  }

  const lower = message.toLowerCase();

  // Buscar respuesta por keywords
  const match = RESPONSES.find(r => r.keywords.some(kw => lower.includes(kw)));
  const reply = match ? match.reply : DEFAULT_REPLY;

  // Simular delay del bot
  setTimeout(() => {
    res.json({ reply });
  }, 300);
});

module.exports = router;
