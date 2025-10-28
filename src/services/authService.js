const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');

const SECRET = 'bomboniere_secret'; // Em produção, use variável de ambiente

class AuthService {
  static async register(login, password) {
    const existing = UserModel.findByLogin(login);
    if (existing) throw new Error('Usuário já existe');
    const passwordHash = await bcrypt.hash(password, 10);
    return UserModel.create(login, passwordHash);
  }

  static async login(login, password) {
    const user = UserModel.findByLogin(login);
    if (!user) throw new Error('Usuário não encontrado');
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw new Error('Senha inválida');
    const token = jwt.sign({ userId: user.id }, SECRET, { expiresIn: '2h' });
    return { token, userId: user.id };
  }

  static verifyToken(token) {
    try {
      return jwt.verify(token, SECRET);
    } catch (err) {
      return null;
    }
  }
}

module.exports = AuthService;
