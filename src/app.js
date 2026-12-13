const express = require("express");
const cors = require("cors");
const productosRoutes = require("./routes/productos.routes");
const pedidosRoutes = require("./routes/pedidos.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

app.get("/", (req, res) => {
  res.status(200).json({
    servicio: "API REST BBTECH",
    estado: "activo",
    version: "1.0.0"
  });
});

app.use("/api/productos", productosRoutes);
app.use("/api/pedidos", pedidosRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

module.exports = app;