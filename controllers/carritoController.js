// controllers/carritoController.js
const mongoose = require("mongoose");
const Carrito = require("../models/carrito");
const Producto = require("../models/producto");

const {
  Types: { ObjectId },
} = mongoose;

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
    return res.status(200).json(carrito); // 200 si ya existía/asegurado
  } catch (e) {
    console.error(e);
    return res.status(500).send("Hubo un error al crear/obtener el carrito");
  }
};

// Obtener carrito del usuario
exports.getCarrito = async (req, res) => {
  try {
    const carrito = await Carrito.findOne({
      usuario: req.userId,
      estado: "activo",
    }).populate({
      path: "productos.producto",
      select: "nombre precio stock imagen",
    });

    if (!carrito) {
      return res.status(404).json({ msg: "Carrito no encontrado" });
    }

    return res.json(carrito);
  } catch (e) {
    console.error(e);
    return res.status(500).send("Hubo un error al obtener el carrito");
  }
};

// Agregar producto (o incrementar cantidad si ya existe)
exports.addProducto = async (req, res) => {
  try {
    const { productoId, cantidad = 1 } = req.body;

    if (!productoId)
      return res.status(400).json({ msg: "productoId es requerido" });
    if (!ObjectId.isValid(productoId))
      return res.status(400).json({ msg: "productoId inválido" });
    if (cantidad <= 0)
      return res.status(400).json({ msg: "cantidad debe ser >= 1" });

    const prod = await Producto.findById(productoId);
    if (!prod) return res.status(404).json({ msg: "Producto no encontrado" });

    const carrito = await ensureCarrito(req.userId);

    const item = carrito.productos.find((i) => i.producto.equals(productoId));
    if (item) {
      item.cantidad += Number(cantidad);
    } else {
      carrito.productos.push({
        producto: productoId,
        cantidad: Number(cantidad),
      });
    }

    await carrito.save();
    await carrito.populate({
      path: "productos.producto",
      select: "nombre precio stock imagen",
    });

    return res.json(carrito);
  } catch (e) {
    console.error(e);
    return res.status(500).send("Hubo un error al agregar el producto");
  }
};

// Actualizar cantidad de un producto
exports.updateCantidad = async (req, res) => {
  try {
    const { productoId } = req.params;
    const { cantidad } = req.body;

    if (!productoId)
      return res.status(400).json({ msg: "productoId es requerido" });
    if (!ObjectId.isValid(productoId))
      return res.status(400).json({ msg: "productoId inválido" });
    if (cantidad == null || cantidad < 1)
      return res.status(400).json({ msg: "cantidad debe ser >= 1" });

    const carrito = await Carrito.findOne({
      usuario: req.userId,
      estado: "activo",
    });
    if (!carrito) return res.status(404).json({ msg: "Carrito no encontrado" });

    const item = carrito.productos.find((i) => i.producto.equals(productoId));
    if (!item)
      return res.status(404).json({ msg: "Producto no está en el carrito" });

    item.cantidad = Number(cantidad);

    await carrito.save();
    await carrito.populate({
      path: "productos.producto",
      select: "nombre precio stock imagen",
    });

    return res.json(carrito);
  } catch (e) {
    console.error(e);
    return res.status(500).send("Hubo un error al actualizar la cantidad");
  }
};

// Eliminar un producto del carrito
exports.removeProducto = async (req, res) => {
  try {
    const { productoId } = req.params;

    if (!productoId)
      return res.status(400).json({ msg: "productoId es requerido" });
    if (!ObjectId.isValid(productoId))
      return res.status(400).json({ msg: "productoId inválido" });

    const carrito = await Carrito.findOne({
      usuario: req.userId,
      estado: "activo",
    });
    if (!carrito) return res.status(404).json({ msg: "Carrito no encontrado" });

    const originalLen = carrito.productos.length;
    carrito.productos = carrito.productos.filter(
      (i) => !i.producto.equals(productoId)
    );

    if (carrito.productos.length === originalLen) {
      return res.status(404).json({ msg: "Producto no estaba en el carrito" });
    }

    await carrito.save();
    await carrito.populate({
      path: "productos.producto",
      select: "nombre precio stock imagen",
    });

    return res.json(carrito);
  } catch (e) {
    console.error(e);
    return res.status(500).send("Hubo un error al eliminar el producto");
  }
};
