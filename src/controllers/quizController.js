var quizModel = require("../models/quizModel");

function salvarResultado(req, res) {
    var idUsuario = Number(req.session.usuario.id);
    var nomeQuiz = String(req.body.quiz || "").trim();
    var nota = Number(req.body.nota);

    if (!Number.isInteger(idUsuario) || idUsuario <= 0 || !nomeQuiz || !Number.isFinite(nota) || nota < 0 || nota > 10) {
        return res.status(400).json({ mensagem: "Informe usuário, quiz e nota válidos." });
    }

    quizModel.salvarResultado(idUsuario, nomeQuiz, nota)
        .then(function () { res.status(201).json({ mensagem: "Resultado registrado." }); })
        .catch(function (erro) { console.error(erro); res.status(500).json({ mensagem: "Não foi possível salvar o resultado." }); });
}

function buscarMelhoresResultados(req, res) {
    var idUsuario = Number(req.session.usuario.id);
    if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
        return res.status(400).json({ mensagem: "Informe um usuário válido." });
    }
    quizModel.buscarMelhoresResultados(idUsuario)
        .then(function (resultados) { res.json(resultados); })
        .catch(function (erro) { console.error(erro); res.status(500).json({ mensagem: "Não foi possível consultar os resultados." }); });
}

module.exports = { salvarResultado, buscarMelhoresResultados };
