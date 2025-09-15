const express = require('express');
const router = express.Router();
const carritoController = require('../controllers/carritoController');

// Crear carrito
router.post('/', carritoController.createCarrito);

// Obtener carrito
router.get('/:id', carritoController.getCarrito);

// Agregar producto al carrito
router.post('/addProducto', carritoController.addProducto);

// Eliminar producto del carrito
router.delete('/:carritoId/removeProducto/:productoId', carritoController.removeProducto);

// Actualizar cantidad de producto en el carrito
router.put('/updateCantidad', carritoController.updateCantidad);

module.exports = router;
