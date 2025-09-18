// controllers/carritoController.js
const Carrito = require("../models/carrito");
const Producto = require("../models/producto");

// helper: asegura un carrito activo para el usuario
async function ensureCarrito(userId) {
  let carrito = await Carrito.findOne({ usuario: userId, estado: "activo" });
  if (!carrito) {
    carrito = await Carrito.create({ usuario: userId, productos: [] });
  }
  return carrito;
}

// Crear (o devolver) carrito del usuario autenticado
exports.createCarrito = async (req, res) => {
  try {
    const carrito = await ensureCarrito(req.userId);
    res.status(201).json(carrito);
  } catch (e) {
    console.error(e);
    res.status(500).send("Hubo un error al crear/obtener el carrito");
  }
};

// Obtener carrito del usuario
exports.getCarrito = async (req, res) => {
  try {
    const carrito = await Carrito.findOne({
      usuario: req.userId,
      estado: "activo",
    }).populate("productos.producto");
    if (!carrito) return res.status(404).json({ msg: "Carrito no encontrado" });
    res.json(carrito);
  } catch (e) {
    console.error(e);
    res.status(500).send("Hubo un error al obtener el carrito");
  }
};

// Agregar producto (o incrementar cantidad si ya existe)
exports.addProducto = async (req, res) => {
  try {
    const { productoId, cantidad = 1 } = req.body;
    if (!productoId)
      return res.status(400).json({ msg: "productoId es requerido" });
    if (cantidad <= 0)
      return res.status(400).json({ msg: "cantidad debe ser >= 1" });

    const prod = await Producto.findById(productoId);
    if (!prod) return res.status(404).json({ msg: "Producto no encontrado" });

    const carrito = await ensureCarrito(req.userId);

    const item = carrito.productos.find(
      (i) => i.producto.toString() === productoId
    );
    if (item) item.cantidad += Number(cantidad);
    else
      carrito.productos.push({
        producto: productoId,
        cantidad: Number(cantidad),
      });

    await carrito.save();
    await carrito.populate("productos.producto");
    res.json(carrito);
  } catch (e) {
    console.error(e);
    res.status(500).send("Hubo un error al agregar el producto");
  }
};

// Actualizar cantidad de un producto
exports.updateCantidad = async (req, res) => {
  try {
    const { productoId, cantidad } = req.body;
    if (!productoId)
      return res.status(400).json({ msg: "productoId es requerido" });
    if (cantidad == null || cantidad < 1)
      return res.status(400).json({ msg: "cantidad debe ser >= 1" });

    const carrito = await Carrito.findOne({
      usuario: req.userId,
      estado: "activo",
    });
    if (!carrito) return res.status(404).json({ msg: "Carrito no encontrado" });

    const item = carrito.productos.find(
      (i) => i.producto.toString() === productoId
    );
    if (!item)
      return res.status(404).json({ msg: "Producto no está en el carrito" });

    item.cantidad = Number(cantidad);
    await carrito.save();
    await carrito.populate("productos.producto");
    res.json(carrito);
  } catch (e) {
    console.error(e);
    res.status(500).send("Hubo un error al actualizar la cantidad");
  }
};

// Eliminar un producto del carrito
exports.removeProducto = async (req, res) => {
  try {
    const { productoId } = req.params;
    if (!productoId)
      return res.status(400).json({ msg: "productoId es requerido" });

    const carrito = await Carrito.findOne({
      usuario: req.userId,
      estado: "activo",
    });
    if (!carrito) return res.status(404).json({ msg: "Carrito no encontrado" });

    carrito.productos = carrito.productos.filter(
      (i) => i.producto.toString() !== productoId
    );
    await carrito.save();
    await carrito.populate("productos.producto");
    res.json(carrito);
  } catch (e) {
    console.error(e);
    res.status(500).send("Hubo un error al eliminar el producto");
  }
};
