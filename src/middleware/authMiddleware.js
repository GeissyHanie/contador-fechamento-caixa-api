const AuthService = require('../services/authService');

function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ error: 'Token não fornecido' });
  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token inválido' });
  const payload = AuthService.verifyToken(token);
  if (!payload) return res.status(401).json({ error: 'Token inválido ou expirado' });
  req.userId = payload.userId;
  next();
}

module.exports = authMiddleware;
