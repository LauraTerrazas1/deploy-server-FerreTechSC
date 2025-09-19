// routes/carritoRoute.js
const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/carritoController");
const auth = require("../middleware/auth");

// Todas requieren estar logueado
router.post("/", auth, ctrl.createCarrito); // crear/asegurar carrito
router.get("/", auth, ctrl.getCarrito); // obtener carrito

// Subrecurso: productos del carrito
router.post("/productos", auth, ctrl.addProducto); // agregar producto
router.put("/productos/:productoId", auth, ctrl.updateCantidad); // actualizar cantidad
router.delete("/productos/:productoId", auth, ctrl.removeProducto); // eliminar producto

module.exports = router;
