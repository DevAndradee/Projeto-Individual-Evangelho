var express = require("express");
var router = express.Router();
var quizController = require("../controllers/quizController");

router.post("/salvarResultado", quizController.salvarResultado);
router.get("/maiorNota", quizController.buscarMelhoresResultados);

module.exports = router;
