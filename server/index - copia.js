/**
 * ShoeVault — Express Server
 * Entry point del backend API.
 * Puerto: 3000
 */
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;
app.use(
  cors({
    // Permite temporalmente cualquier origen
    origin: "*",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Importar rutas ───
const productsRouter = require("./routes/products");
const { apiRouter: authApiRouter } = require("./routes/auth");
const cartRouter = require("./routes/cart");
const contactRouter = require("./routes/contact");
const chatbotRouter = require("./routes/chatbot");
const newsletterRouter = require("./routes/newsletter");

// ─── Montar rutas ───
app.use("/api/products", productsRouter);
app.use("/api", authApiRouter); // /api/register, /api/user-status, /api/current-user, /api/recover-password
app.use("/", authApiRouter); // POST /login, POST /logout (rutas sin /api)
app.use("/api/cart", cartRouter);
app.use("/api/contact", contactRouter);
app.use("/api/chatbot", chatbotRouter);
app.use("/api/newsletter", newsletterRouter);

// ─── Ruta raíz info ───
app.get("/info", (req, res) => {
  res.json({
    name: "ShoeVault API",
    version: "1.0.0",
    status: "running",
  });
});

// ─── Iniciar servidor ───
app.listen(PORT, () => {
  console.log(
    `\n🏪 ShoeVault API Server corriendo en http://localhost:${PORT}`,
  );
  console.log(`   Endpoints disponibles en http://localhost:${PORT}/info\n`);
});
