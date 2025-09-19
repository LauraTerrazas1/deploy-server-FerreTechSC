// models/carrito.js
const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    producto: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Producto",
      required: true,
    },
    cantidad: {
      type: Number,
      required: true,
      default: 1,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "La cantidad debe ser un número entero",
      },
    },
  },
  { _id: false }
);

const carritoSchema = new mongoose.Schema(
  {
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },
    productos: [itemSchema],
    estado: { type: String, enum: ["activo", "finalizado"], default: "activo" },
  },
  { timestamps: true }
);

// Un carrito "activo" por usuario
carritoSchema.index(
  { usuario: 1, estado: 1 },
  { unique: true, partialFilterExpression: { estado: "activo" } }
);

// Ayuda en consultas por usuario
carritoSchema.index({ usuario: 1 });

module.exports = mongoose.model("Carrito", carritoSchema);
