const store = require("../data/store");

const crearPedido = (req, res) => {
  const { clienteId, items } = req.body;

  if (!clienteId || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      error: "El pedido debe incluir clienteId y al menos un elemento en items."
    });
  }

  let total = 0;
  const detalle = [];

  for (const item of items) {
    const producto = store.productos.find((p) => p.id === Number(item.productoId));
    const cantidad = Number(item.cantidad);

    if (!producto) {
      return res.status(404).json({
        error: `Producto con ID ${item.productoId} no encontrado.`
      });
    }

    if (!cantidad || cantidad <= 0 || producto.stock < cantidad) {
      return res.status(409).json({
        error: `Stock insuficiente para ${producto.nombre}. Disponible: ${producto.stock}`
      });
    }

    producto.stock -= cantidad;
    const subtotal = Number((producto.precioMayoreo * cantidad).toFixed(2));
    total += subtotal;

    detalle.push({
      productoId: producto.id,
      sku: producto.sku,
      nombre: producto.nombre,
      cantidad,
      precioUnitario: producto.precioMayoreo,
      subtotal
    });
  }

  const nuevoPedido = {
    id: store.nextPedidoId++,
    clienteId: String(clienteId).trim(),
    fecha: new Date().toISOString(),
    estado: "CONFIRMADO",
    total: Number(total.toFixed(2)),
    items: detalle
  };

  store.pedidos.push(nuevoPedido);

  return res.status(201).json({
    mensaje: "Pedido registrado con éxito",
    data: nuevoPedido
  });
};

const obtenerPedidos = (req, res) => {
  return res.status(200).json({
    total: store.pedidos.length,
    data: store.pedidos
  });
};

module.exports = {
  crearPedido,
  obtenerPedidos
};
