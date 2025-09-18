// middleware/auth.js
const jwt = require('jsonwebtoken');

module.exports = function auth(req, res, next) {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ msg: 'No hay token, autorización denegada' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // soporta payload { id } y { user: { id } }
    req.userId = decoded?.id || decoded?.user?.id;
    if (!req.userId) return res.status(401).json({ msg: 'Token sin id de usuario' });
    next();
  } catch (err) {
    return res.status(401).json({ msg: 'Token no válido' });
  }
};