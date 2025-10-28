const AuthService = require('../services/authService');

const userController = {
  async register(req, res) {
    try {
      const { login, password } = req.body;
      if (!login || !password) return res.status(400).json({ error: 'Login e senha obrigatórios' });
      const user = await AuthService.register(login, password);
      res.status(201).json({ id: user.id, login: user.login });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async login(req, res) {
    try {
      const { login, password } = req.body;
      if (!login || !password) return res.status(400).json({ error: 'Login e senha obrigatórios' });
      const { token, userId } = await AuthService.login(login, password);
      res.json({ token, userId });
    } catch (err) {
      res.status(401).json({ error: err.message });
    }
  }
};

module.exports = userController;
