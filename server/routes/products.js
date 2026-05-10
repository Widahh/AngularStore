/**
 * Products Routes
 * GET /api/products — Devuelve productos con filtrado opcional
 */
const express = require('express');
const router = express.Router();
const products = require('../data/products.json');

router.get('/', (req, res) => {
  let result = [...products];
  const { familia, category, search, precioMin, precioMax, ofertas, sort } = req.query;

  // Filtro por familia
  if (familia) {
    result = result.filter(p => p.familia === familia);
  }

  // Filtro por categoría (puede ser separada por comas)
  if (category) {
    const cats = category.split(',');
    result = result.filter(p => cats.includes(p.category));
  }

  // Filtro por búsqueda de texto
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }

  // Filtro por precio mínimo
  if (precioMin) {
    result = result.filter(p => (p.offerPrice || p.price) >= parseFloat(precioMin));
  }

  // Filtro por precio máximo
  if (precioMax) {
    result = result.filter(p => (p.offerPrice || p.price) <= parseFloat(precioMax));
  }

  // Filtro solo ofertas
  if (ofertas === 'true') {
    result = result.filter(p => p.offerPrice != null);
  }

  // Ordenamiento
  if (sort) {
    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => (a.offerPrice || a.price) - (b.offerPrice || b.price));
        break;
      case 'price-desc':
        result.sort((a, b) => (b.offerPrice || b.price) - (a.offerPrice || a.price));
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'newest':
        result.sort((a, b) => b.id - a.id);
        break;
    }
  }

  res.json(result);
});

module.exports = router;
