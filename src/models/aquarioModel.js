var database = require("../database/config");

function buscarAquariosPorEmpresa(empresaId) {
    var instrucaoSql = `SELECT * FROM aquario`;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function cadastrar(empresaId, descricao) {
    var instrucaoSql = `INSERT INTO aquario (descricao) VALUES ('${descricao}')`;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = { buscarAquariosPorEmpresa, cadastrar };
