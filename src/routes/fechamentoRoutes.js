const express = require('express');
const fechamentoController = require('../controllers/fechamentoController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.use(authMiddleware);

// Finalizar fechamento
router.post('/finalizar', fechamentoController.finalizarFechamento);
// Resultado final
router.get('/resultado', fechamentoController.resultadoFinal);

module.exports = router;
