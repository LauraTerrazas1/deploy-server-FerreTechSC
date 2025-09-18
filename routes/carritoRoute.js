const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/carritoController");
const auth = require("../middleware/auth");

// Todas las rutas de carrito requieren estar logueado
router.post("/", auth, ctrl.createCarrito); // crea/asegura el carrito del usuario
router.get("/", auth, ctrl.getCarrito); // obtener carrito del usuario
router.post("/addProducto", auth, ctrl.addProducto); // agregar
router.put("/updateCantidad", auth, ctrl.updateCantidad); // actualizar cantidad
router.delete("/:productoId/removeProducto", auth, ctrl.removeProducto); // eliminar

module.exports = router;
