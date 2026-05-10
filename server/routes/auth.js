/**
 * Auth Routes
 * POST /login, POST /logout, POST /api/register,
 * POST /api/recover-password, GET /api/user-status/:email, GET /api/current-user
 */
const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const usersFile = path.join(__dirname, '..', 'data', 'users.json');

/** Lee usuarios del archivo JSON */
function getUsers() {
  try {
    const data = fs.readFileSync(usersFile, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

/** Guarda usuarios al archivo JSON */
function saveUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

// Sesión actual en memoria (simplificada)
let currentSession = null;

// ─── Registro ───
router.post('/register', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  const users = getUsers();

  // Verificar si el email ya existe
  if (users.find(u => u.email === email)) {
    return res.status(409).json({ error: 'El email ya está registrado' });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
    password, // En producción se hashearía
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);

  // Autologin
  currentSession = { id: newUser.id, name: newUser.name, email: newUser.email };

  // Devolver sin password
  res.status(201).json({ id: newUser.id, name: newUser.name, email: newUser.email });
});

// ─── Login ───
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
  }

  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ error: 'Credenciales incorrectas' });
  }

  currentSession = { id: user.id, name: user.name, email: user.email };
  res.json({ id: user.id, name: user.name, email: user.email });
});

// ─── Logout ───
router.post('/logout', (req, res) => {
  currentSession = null;
  res.json({ message: 'Sesión cerrada correctamente' });
});

// ─── Estado del usuario ───
router.get('/user-status/:email', (req, res) => {
  const users = getUsers();
  const user = users.find(u => u.email === req.params.email);
  res.json({ exists: !!user });
});

// ─── Usuario actual ───
router.get('/current-user', (req, res) => {
  if (currentSession) {
    res.json(currentSession);
  } else {
    res.status(401).json({ error: 'No hay sesión activa' });
  }
});

// ─── Recuperar contraseña ───
router.post('/recover-password', (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'El email es obligatorio' });
  }

  const users = getUsers();
  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(404).json({ error: 'Email no encontrado' });
  }

  // Simular envío de email
  res.json({ message: 'Se ha enviado un email con las instrucciones para restablecer tu contraseña' });
});

module.exports = { apiRouter: router };
