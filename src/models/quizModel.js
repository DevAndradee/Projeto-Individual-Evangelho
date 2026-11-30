var database = require("../database/config");

function salvarResultado(idUsuario, nomeQuiz, nota) {
    var instrucaoSql = `INSERT INTO resultado_quiz (fk_usuario, nome_quiz, nota) VALUES (${Number(idUsuario)}, '${String(nomeQuiz).replace(/'/g, "''")}', ${Number(nota)});`;
    return database.executar(instrucaoSql);
}

function buscarMelhoresResultados(idUsuario) {
    var instrucaoSql = `SELECT nome_quiz, MIN(nota) AS menorNota, MAX(nota) AS maiorNota FROM resultado_quiz WHERE fk_usuario = ${Number(idUsuario)} GROUP BY nome_quiz;`;
    return database.executar(instrucaoSql);
}

module.exports = { salvarResultado, buscarMelhoresResultados };
