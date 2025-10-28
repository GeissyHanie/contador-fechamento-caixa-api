const CaixaModel = require('../models/caixaModel');

const DENOMINACOES = [200, 100, 50, 20, 10, 5, 2, 1, 0.5, 0.25, 0.1, 0.05];

const caixaController = {
  iniciarContagem(req, res) {
    const userId = req.userId;
    const denominacoes = DENOMINACOES.map(valor => ({ valor, quantidade: 0 }));
    const contagem = CaixaModel.create(userId, denominacoes);
    res.status(201).json(contagem);
  },

  atualizarDenominacao(req, res) {
    const { id } = req.params;
    const { denominacoes } = req.body;
    const contagem = CaixaModel.update(id, denominacoes);
    if (!contagem) return res.status(404).json({ error: 'Contagem não encontrada' });
    res.json(contagem);
  },

  finalizarContagem(req, res) {
    const { id } = req.params;
    const contagem = CaixaModel.finalize(id);
    if (!contagem) return res.status(404).json({ error: 'Contagem não encontrada' });
    res.json(contagem);
  },

  revisarContagem(req, res) {
    const { id } = req.params;
    const contagem = CaixaModel.findById(id);
    if (!contagem) return res.status(404).json({ error: 'Contagem não encontrada' });
    res.json(contagem);
  },

  calcularTotal(req, res) {
    const { id } = req.params;
    const contagem = CaixaModel.findById(id);
    if (!contagem) return res.status(404).json({ error: 'Contagem não encontrada' });
    const total = contagem.denominacoes.reduce((acc, d) => acc + d.valor * d.quantidade, 0);
    res.json({ total });
  }
};

module.exports = caixaController;
