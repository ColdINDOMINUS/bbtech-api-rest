const store = require("../data/store");

// READ: Obtener todos los productos (con filtro opcional por categoría)
const obtenerProductos = (req, res) => {
  const { categoria } = req.query;

  if (categoria) {
    const filtrados = store.productos.filter(
      (p) => p.categoria.toLowerCase() === String(categoria).toLowerCase()
    );
    return res.status(200).json({
      total: filtrados.length,
      data: filtrados
    });
  }

  return res.status(200).json({
    total: store.productos.length,
    data: store.productos
  });
};

// READ: Obtener un producto por ID
const obtenerProductoPorId = (req, res) => {
  const id = Number(req.params.id);
  const producto = store.productos.find((p) => p.id === id);

  if (!producto) {
    return res.status(404).json({
      error: "Producto no encontrado",
      id
    });
  }

  return res.status(200).json({ data: producto });
};

// CREATE: Registrar un nuevo producto
const crearProducto = (req, res) => {
  const { sku, nombre, categoria, presentacion, precioMayoreo, stock } = req.body;

  if (!sku || !nombre || !categoria || precioMayoreo === undefined || stock === undefined) {
    return res.status(400).json({
      error: "Faltan campos obligatorios: sku, nombre, categoria, precioMayoreo y stock."
    });
  }

  if (Number(precioMayoreo) <= 0 || Number(stock) < 0) {
    return res.status(400).json({
      error: "precioMayoreo debe ser mayor a 0 y stock no puede ser negativo."
    });
  }

  const nuevoProducto = {
    id: store.nextProductoId++,
    sku: String(sku).trim(),
    nombre: String(nombre).trim(),
    categoria: String(categoria).trim(),
    presentacion: presentacion ? String(presentacion).trim() : "Unidad",
    precioMayoreo: Number(precioMayoreo),
    stock: Number(stock)
  };

  store.productos.push(nuevoProducto);

  return res.status(201).json({
    mensaje: "Producto creado exitosamente",
    data: nuevoProducto
  });
};

// UPDATE: Actualizar producto existente por ID
const actualizarProducto = (req, res) => {
  const id = Number(req.params.id);
  const index = store.productos.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: "Producto no encontrado",
      id
    });
  }

  const actual = store.productos[index];
  const { sku, nombre, categoria, presentacion, precioMayoreo, stock } = req.body;

  if (precioMayoreo !== undefined && Number(precioMayoreo) <= 0) {
    return res.status(400).json({
      error: "precioMayoreo debe ser mayor a 0."
    });
  }

  if (stock !== undefined && Number(stock) < 0) {
    return res.status(400).json({
      error: "stock no puede ser negativo."
    });
  }

  const actualizado = {
    ...actual,
    sku: sku !== undefined ? String(sku).trim() : actual.sku,
    nombre: nombre !== undefined ? String(nombre).trim() : actual.nombre,
    categoria: categoria !== undefined ? String(categoria).trim() : actual.categoria,
    presentacion: presentacion !== undefined ? String(presentacion).trim() : actual.presentacion,
    precioMayoreo: precioMayoreo !== undefined ? Number(precioMayoreo) : actual.precioMayoreo,
    stock: stock !== undefined ? Number(stock) : actual.stock
  };

  store.productos[index] = actualizado;

  return res.status(200).json({
    mensaje: "Producto actualizado correctamente",
    data: actualizado
  });
};

// DELETE: Eliminar producto por ID
const eliminarProducto = (req, res) => {
  const id = Number(req.params.id);
  const index = store.productos.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: "Producto no encontrado",
      id
    });
  }

  const [eliminado] = store.productos.splice(index, 1);

  return res.status(200).json({
    mensaje: "Producto eliminado correctamente",
    data: eliminado
  });
};

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};