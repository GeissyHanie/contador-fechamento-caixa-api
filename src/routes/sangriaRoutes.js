const express = require('express');
const sangriaController = require('../controllers/sangriaController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.use(authMiddleware);

// Iniciar sangria
router.post('/iniciar', sangriaController.iniciarSangria);
// Atualizar denominação
router.put('/:id/denominacoes', sangriaController.atualizarDenominacao);
// Finalizar sangria
router.post('/:id/finalizar', sangriaController.finalizarSangria);
// Revisar sangria
router.get('/:id/revisar', sangriaController.revisarSangria);
// Calcular total
router.get('/:id/total', sangriaController.calcularTotal);

module.exports = router;
