const express = require('express');
const caixaController = require('../controllers/caixaController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.use(authMiddleware);

// Iniciar contagem
router.post('/iniciar', caixaController.iniciarContagem);
// Atualizar denominação
router.put('/:id/denominacoes', caixaController.atualizarDenominacao);
// Finalizar contagem
router.post('/:id/finalizar', caixaController.finalizarContagem);
// Revisar contagem
router.get('/:id/revisar', caixaController.revisarContagem);
// Calcular total
router.get('/:id/total', caixaController.calcularTotal);

module.exports = router;
