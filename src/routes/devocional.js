var express = require("express");
var router = express.Router();
var devocionalController = require("../controllers/devocionalController");

router.get("/hoje", devocionalController.buscarResumoHoje);
router.post("/concluir", devocionalController.concluirDevocional);
router.get("/historico", devocionalController.buscarHistorico);

module.exports = router;
