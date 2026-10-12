var aquarioModel = require("../models/aquarioModel");

function buscarAquariosPorEmpresa(req, res) {
    var idUsuario = req.params.idUsuario || req.params.empresaId;
    aquarioModel.buscarAquariosPorEmpresa(idUsuario).then(function (resultado) {
        if (resultado.length > 0) res.status(200).json(resultado);
        else res.status(204).json([]);
    }).catch(function (erro) {
        console.log(erro);
        res.status(500).json(erro.sqlMessage);
    });
}

function cadastrar(req, res) {
    var descricao = req.body.descricao;
    var idUsuario = req.body.idUsuario;
    if (descricao == undefined || idUsuario == undefined) return res.status(400).send("Informe descrição e usuário.");
    aquarioModel.cadastrar(idUsuario, descricao).then(function (resultado) {
        res.status(201).json(resultado);
    }).catch(function (erro) {
        console.log(erro);
        res.status(500).json(erro.sqlMessage);
    });
}

module.exports = { buscarAquariosPorEmpresa, cadastrar };
