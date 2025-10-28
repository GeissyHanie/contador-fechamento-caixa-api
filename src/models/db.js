// Banco de dados em memória
const db = {
  users: [], // { id, login, passwordHash }
  contagens: [], // { id, userId, denominacoes: [{valor, quantidade}], finalizada: false }
  sangrias: [], // { id, userId, denominacoes: [{valor, quantidade}], finalizada: false }
  fechamentos: [] // { id, userId, saldoAntes, valorSangria, saldoFinal }
};

module.exports = db;
