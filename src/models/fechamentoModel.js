const db = require('./db');
const { v4: uuidv4 } = require('uuid');

class FechamentoModel {
  static create(userId, saldoAntes, valorSangria, saldoFinal) {
    const fechamento = { id: uuidv4(), userId, saldoAntes, valorSangria, saldoFinal };
    db.fechamentos.push(fechamento);
    return fechamento;
  }

  static findByUserId(userId) {
    return db.fechamentos.filter(f => f.userId === userId);
  }

  static findById(id) {
    return db.fechamentos.find(f => f.id === id);
  }
}

module.exports = FechamentoModel;
