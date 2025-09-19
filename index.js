// index.js
require("dotenv").config({ path: __dirname + "/.env" });
console.log(
  "JWT_SECRET:",
  process.env.JWT_SECRET ? "*** (presente)" : "FALTANTE"
);

const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
const morgan = require("morgan");

// Routers (ejemplos; mantén los tuyos)
const carritoRouter = require("./routes/carritoRoute");
const usuarioRouter = require("./routes/usuarioRoute");

const operacion = require("./routes/operacionRoute");
const productos = require("./routes/productoRoute");
const ventas = require("./routes/ventasRoute");
const compras = require("./routes/comprasRoute");
const cotizaciones = require("./routes/cotizacionRoute");
const proveedores = require("./routes/proveedorRoute");
const clientes = require("./routes/clienteRoute");
const categorias = require("./routes/categoriaRoute");
const marcas = require("./routes/marcaRoute");
const ingresoProductos = require("./routes/ingresoProductoRoute");
const salidaProductos = require("./routes/salidaRoute");
const lugaresEntrega = require("./routes/lugaresEntregaRoute");
const rutasComprasSugeridas = require("./routes/compraSugeridasRoute");
const devolucion = require("./routes/devolucionRoute.js");
const entregas = require("./routes/entregasRoute.js");

const app = express();

// DB
connectDB();

// Middlewares globales
app.use(morgan("[:date] :method :url :status - :response-time ms"));
app.use(
  cors({
    origin: true,
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization", "x-auth-token"],
    exposedHeaders: ["Authorization", "x-auth-token"],
  })
);
app.use(express.json({ limit: "1mb" }));

// Auth (login/registro)
app.use("/api/auth", usuarioRouter);

// Carrito
app.use("/api/carrito", carritoRouter);

// Producto (idealmente monta una sola vez y define rutas internas en el router)
app.use("/api/createProduct", productos);
app.use("/api/getProducts", productos);
app.use("/api/updateProduct", productos);
app.use("/api/getProduct", productos);
app.use("/api/deleteProduct", productos);
app.use("/api/exportarProductos", productos);
app.use("/api/obtenerProdProv", productos);

// Operación
app.use("/api/operacion", operacion);

// Ventas
app.use("/api/registrarVenta", ventas);
app.use("/api/obtenerVentas", ventas);
app.use("/api/obtenerDetallesVenta", ventas);
app.use("/api/obtenerVenta", ventas);
app.use("/api/actualizarVenta", ventas);
app.use("/api/ventas", ventas);

// Compras
app.use("/api/registrarCompra", compras);
app.use("/api/obtenerCompras", compras);
app.use("/api/obtenerDetallesCompra", compras);
app.use("/api/obtenerCompra", compras);
app.use("/api/actualizarCompra", compras);
app.use("/api/exportarCompras", compras);

// Cotizaciones (nota: estás montando el mismo router muchas veces; idealmente 1 vez)
app.use("/api/registrarCotizacion", cotizaciones);
app.use("/api/obtenerCotizaciones", cotizaciones);
app.use("/api/obtenerDetallesCotizacion", cotizaciones);
app.use("/api/cotizacion", cotizaciones);
app.use("/api/obtenerCotizacion", cotizaciones);
app.use("/api/actualizarCotizacion", cotizaciones);
app.use("/api/exportarCotizacion", cotizaciones);

// Proveedores
app.use("/api/registerProveedor", proveedores);
app.use("/api/getProveedores", proveedores);
app.use("/api/updateProveedor", proveedores);
app.use("/api/getProveedor", proveedores);
app.use("/api/deleteProveedor", proveedores);

// Clientes
app.use("/api/registrarCliente", clientes);
app.use("/api/getClientes", clientes);
app.use("/api/updateCliente", clientes);
app.use("/api/getCliente", clientes);
app.use("/api/deleteCliente", clientes);
app.use("/api/exportarClientes", clientes);

// Categorías
app.use("/api/registerCategoria", categorias);
app.use("/api/getCategorias", categorias);
app.use("/api/updateCategoria", categorias);
app.use("/api/getCategoria", categorias);
app.use("/api/deleteCategoria", categorias);

// Marcas
app.use("/api/registerMarca", marcas);
app.use("/api/getMarcas", marcas);
app.use("/api/updateMarca", marcas);
app.use("/api/getMarca", marcas);
app.use("/api/deleteMarca", marcas);

// Ingresos/Salidas/Devoluciones
app.use("/api/getIngresos", ingresoProductos);
app.use("/api/getIngreso", ingresoProductos);

app.use("/api/getDevoluciones", devolucion);
app.use("/api/getDevolucion", devolucion);

app.use("/api/getSalidas", salidaProductos);
app.use("/api/getSalida", salidaProductos);

// Lugares de entrega
app.use("/api/registerLugar", lugaresEntrega);
app.use("/api/getLugares", lugaresEntrega);
app.use("/api/getLugar", lugaresEntrega);
app.use("/api/updateLugar", lugaresEntrega);
app.use("/api/exportarLugares", lugaresEntrega);

// Compras sugeridas
app.use("/api/comprasSugeridas", rutasComprasSugeridas);

// Entregas
app.use("/api/getEntregas", entregas);
app.use("/api/getEntrega", entregas);
app.use("/api/updateEntrega", entregas);
app.use("/api/exportarEntregas", entregas);

// Server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});
