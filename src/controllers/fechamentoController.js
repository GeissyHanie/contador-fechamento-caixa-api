const FechamentoModel = require('../models/fechamentoModel');
const CaixaModel = require('../models/caixaModel');
const SangriaModel = require('../models/sangriaModel');

const fechamentoController = {
  finalizarFechamento(req, res) {
    const userId = req.userId;
    const contagens = CaixaModel.findByUserId(userId).filter(c => c.finalizada);
    const sangrias = SangriaModel.findByUserId(userId).filter(s => s.finalizada);
    if (contagens.length === 0) return res.status(400).json({ error: 'Nenhuma contagem finalizada' });
    const saldoAntes = contagens[contagens.length - 1].denominacoes.reduce((acc, d) => acc + d.valor * d.quantidade, 0);
    const valorSangria = sangrias.length > 0 ? sangrias[sangrias.length - 1].denominacoes.reduce((acc, d) => acc + d.valor * d.quantidade, 0) : 0;
    const saldoFinal = saldoAntes - valorSangria;
    const fechamento = FechamentoModel.create(userId, saldoAntes, valorSangria, saldoFinal);
    res.status(201).json(fechamento);
  },

  resultadoFinal(req, res) {
    const userId = req.userId;
    const fechamentos = FechamentoModel.findByUserId(userId);
    if (fechamentos.length === 0) return res.status(404).json({ error: 'Nenhum fechamento encontrado' });
    res.json(fechamentos[fechamentos.length - 1]);
  }
};

module.exports = fechamentoController;
