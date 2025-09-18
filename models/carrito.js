// models/carrito.js
const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    producto: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Producto",
      required: true,
    },
    cantidad: { type: Number, required: true, default: 1, min: 1 },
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

module.exports = mongoose.model("Carrito", carritoSchema);
