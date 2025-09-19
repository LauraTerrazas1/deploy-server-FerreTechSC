// middleware/auth.js
const jwt = require("jsonwebtoken");

module.exports = function auth(req, res, next) {
  // Acepta x-auth-token o Authorization: Bearer <token>
  const bearer = req.header("Authorization") || req.header("authorization");
  const tokenFromBearer = bearer?.startsWith("Bearer ")
    ? bearer.slice(7)
    : null;
  const token = req.header("x-auth-token") || tokenFromBearer;

  if (!token)
    return res.status(401).json({ msg: "No hay token, autorización denegada" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // soporta payload { id }, { user: { id } } y { userId }
    req.userId = decoded?.id || decoded?.user?.id || decoded?.userId;
    if (!req.userId)
      return res.status(401).json({ msg: "Token sin id de usuario" });
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Token no válido" });
  }
};
