var express = require("express");
var router = express.Router();

router.get("/status", function (req, res) {
    res.json({ status: "ok", message: "API do projeto está funcionando." });
});

module.exports = router;