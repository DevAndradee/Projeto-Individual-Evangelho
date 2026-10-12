var express = require("express");
var router = express.Router();
var aquarioController = require("../controllers/aquarioController");

router.get("/:empresaId", aquarioController.buscarAquariosPorEmpresa);
router.post("/cadastrar", aquarioController.cadastrar);

module.exports = router;
