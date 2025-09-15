const Carrito = require('../models/carrito');
const Producto = require('../models/producto');

// Crear un nuevo carrito
exports.createCarrito = async (req, res) => {
  try {
    const carrito = new Carrito({ productos: [] });
    await carrito.save();
    res.status(201).json(carrito);
  } catch (error) {
    console.log(error);
    res.status(500).send('Hubo un error al crear el carrito');
  }
};

// Obtener el carrito
exports.getCarrito = async (req, res) => {
  try {
    const carrito = await Carrito.findById(req.params.id).populate('productos.producto');
    if (!carrito) {
      return res.status(404).json({ msg: 'Carrito no encontrado' });
    }
    res.json(carrito);
  } catch (error) {
    console.log(error);
    res.status(500).send('Hubo un error al obtener el carrito');
  }
};

// Agregar un producto al carrito
exports.addProducto = async (req, res) => {
  try {
    const { carritoId, productoId, cantidad } = req.body;

    const carrito = await Carrito.findById(carritoId);
    if (!carrito) {
      return res.status(404).json({ msg: 'Carrito no encontrado' });
    }

    const producto = await Producto.findById(productoId);
    if (!producto) {
      return res.status(404).json({ msg: 'Producto no encontrado' });
    }

    const productoExistente = carrito.productos.find(item => item.producto.toString() === productoId);
    if (productoExistente) {
      productoExistente.cantidad += cantidad;
    } else {
      carrito.productos.push({ producto: productoId, cantidad });
    }

    await carrito.save();
    res.json(carrito);
  } catch (error) {
    console.log(error);
    res.status(500).send('Hubo un error al agregar el producto');
  }
};

// Eliminar un producto del carrito
exports.removeProducto = async (req, res) => {
  try {
    const { carritoId, productoId } = req.params;

    const carrito = await Carrito.findById(carritoId);
    if (!carrito) {
      return res.status(404).json({ msg: 'Carrito no encontrado' });
    }

    carrito.productos = carrito.productos.filter(item => item.producto.toString() !== productoId);
    await carrito.save();
    res.json(carrito);
  } catch (error) {
    console.log(error);
    res.status(500).send('Hubo un error al eliminar el producto');
  }
};

// Actualizar la cantidad de un producto en el carrito
exports.updateCantidad = async (req, res) => {
  try {
    const { carritoId, productoId, cantidad } = req.body;

    const carrito = await Carrito.findById(carritoId);
    if (!carrito) {
      return res.status(404).json({ msg: 'Carrito no encontrado' });
    }

    const productoExistente = carrito.productos.find(item => item.producto.toString() === productoId);
    if (!productoExistente) {
      return res.status(404).json({ msg: 'Producto no encontrado en el carrito' });
    }

    productoExistente.cantidad = cantidad;
    await carrito.save();
    res.json(carrito);
  } catch (error) {
    console.log(error);
    res.status(500).send('Hubo un error al actualizar la cantidad');
  }
};
