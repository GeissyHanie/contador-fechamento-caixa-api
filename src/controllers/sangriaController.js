const SangriaModel = require('../models/sangriaModel');

const DENOMINACOES = [200, 100, 50, 20, 10, 5, 2, 1, 0.5, 0.25, 0.1, 0.05];

const sangriaController = {
  iniciarSangria(req, res) {
    const userId = req.userId;
    const denominacoes = DENOMINACOES.map(valor => ({ valor, quantidade: 0 }));
    const sangria = SangriaModel.create(userId, denominacoes);
    res.status(201).json(sangria);
  },

  atualizarDenominacao(req, res) {
    const { id } = req.params;
    const { denominacoes } = req.body;
    const sangria = SangriaModel.update(id, denominacoes);
    if (!sangria) return res.status(404).json({ error: 'Sangria não encontrada' });
    res.json(sangria);
  },

  finalizarSangria(req, res) {
    const { id } = req.params;
    const sangria = SangriaModel.finalize(id);
    if (!sangria) return res.status(404).json({ error: 'Sangria não encontrada' });
    res.json(sangria);
  },

  revisarSangria(req, res) {
    const { id } = req.params;
    const sangria = SangriaModel.findById(id);
    if (!sangria) return res.status(404).json({ error: 'Sangria não encontrada' });
    res.json(sangria);
  },

  calcularTotal(req, res) {
    const { id } = req.params;
    const sangria = SangriaModel.findById(id);
    if (!sangria) return res.status(404).json({ error: 'Sangria não encontrada' });
    const total = sangria.denominacoes.reduce((acc, d) => acc + d.valor * d.quantidade, 0);
    res.json({ total });
  }
};

module.exports = sangriaController;
