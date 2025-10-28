const db = require('./db');
const { v4: uuidv4 } = require('uuid');

class CaixaModel {
  static create(userId, denominacoes) {
    const contagem = { id: uuidv4(), userId, denominacoes, finalizada: false };
    db.contagens.push(contagem);
    return contagem;
  }

  static findByUserId(userId) {
    return db.contagens.filter(c => c.userId === userId);
  }

  static findById(id) {
    return db.contagens.find(c => c.id === id);
  }

  static update(id, denominacoes) {
    const contagem = db.contagens.find(c => c.id === id);
    if (contagem) {
      contagem.denominacoes = denominacoes;
    }
    return contagem;
  }

  static finalize(id) {
    const contagem = db.contagens.find(c => c.id === id);
    if (contagem) {
      contagem.finalizada = true;
    }
    return contagem;
  }
}

module.exports = CaixaModel;
