const store = {
  nextProductoId: 3,
  nextPedidoId: 1,
  productos: [
    {
      id: 1,
      sku: "ABB-LAC-001",
      nombre: "Leche Entera 1L (Caja 12 pzas)",
      categoria: "Lácteos",
      presentacion: "Caja",
      precioMayoreo: 246.0,
      stock: 85
    },
    {
      id: 2,
      sku: "ABB-LIM-004",
      nombre: "Detergente Multiusos 5L (Bote)",
      categoria: "Limpieza",
      presentacion: "Bote",
      precioMayoreo: 118.5,
      stock: 40
    }
  ],
  pedidos: []
};

module.exports = store;