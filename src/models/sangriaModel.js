const db = require('./db');
const { v4: uuidv4 } = require('uuid');

class SangriaModel {
  static create(userId, denominacoes) {
    const sangria = { id: uuidv4(), userId, denominacoes, finalizada: false };
    db.sangrias.push(sangria);
    return sangria;
  }

  static findByUserId(userId) {
    return db.sangrias.filter(s => s.userId === userId);
  }

  static findById(id) {
    return db.sangrias.find(s => s.id === id);
  }

  static update(id, denominacoes) {
    const sangria = db.sangrias.find(s => s.id === id);
    if (sangria) {
      sangria.denominacoes = denominacoes;
    }
    return sangria;
  }

  static finalize(id) {
    const sangria = db.sangrias.find(s => s.id === id);
    if (sangria) {
      sangria.finalizada = true;
    }
    return sangria;
  }
}

module.exports = SangriaModel;
