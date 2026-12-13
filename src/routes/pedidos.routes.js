const { Router } = require("express");
const { crearPedido, obtenerPedidos } = require("../controllers/pedidos.controller");

const router = Router();

router.get("/", obtenerPedidos);
router.post("/", crearPedido);

module.exports = router;
