// Rotas de treinos - os controllers (callbacks) são passados direto para cada rota

const express = require('express');
const router = express.Router();
const controller = require('../controllers/tarefaController');

router.get('/treinos', controller.listarTarefas);
router.get('/treinos/novo', (req, res) => res.render('novo'));
router.post('/treinos', controller.criarTarefa);
router.get('/treinos/:id', controller.obterTarefa);
router.get('/treinos/:id/editar', controller.formularioEditar);
router.post('/treinos/:id', controller.atualizarTarefa);
router.post('/treinos/:id/excluir', controller.excluirTarefa);
router.post('/treinos/:id/concluir', controller.alternarConcluida);

module.exports = router;
