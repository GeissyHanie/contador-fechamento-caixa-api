const db = require('./db');
const { v4: uuidv4 } = require('uuid');

class UserModel {
  static create(login, passwordHash) {
    const user = { id: uuidv4(), login, passwordHash };
    db.users.push(user);
    return user;
  }

  static findByLogin(login) {
    return db.users.find(u => u.login === login);
  }

  static findById(id) {
    return db.users.find(u => u.id === id);
  }
}

module.exports = UserModel;
