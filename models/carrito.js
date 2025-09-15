const mongoose = require('mongoose');

const carritoSchema = new mongoose.Schema({
  productos: [
    {
      producto: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Producto',
        required: true
      },
      cantidad: {
        type: Number,
        required: true
      }
    }
  ],
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario', // Opcional si deseas vincularlo a un usuario
    required: false
  },
  estado: {
    type: String,
    enum: ['activo', 'finalizado'],
    default: 'activo'
  }
}, { timestamps: true });

module.exports = mongoose.model('Carrito', carritoSchema);
