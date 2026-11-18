var database = require("../database/config")

function autenticar(email, senha) {
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function entrar(): ", email, senha)
    var instrucaoSql = `
        SELECT u.id, u.nome, l.email
        FROM login l
        INNER JOIN usuario u ON u.fk_login = l.id
        WHERE l.email = '${email}' AND l.senha = '${senha}';
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

// Coloque os mesmos parâmetros aqui. Vá para a var instrucaoSql
function cadastrar(nome, email, senha) {
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function cadastrar():", nome, email, senha);
    
    var instrucaoLogin = `
        INSERT INTO login (email, senha) VALUES ('${email}', '${senha}');
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoLogin);
    return database.executar(instrucaoLogin)
        .then(function (resultadoLogin) {
            var instrucaoUsuario = `
                INSERT INTO usuario (nome, fk_login) VALUES ('${nome}', ${resultadoLogin.insertId});
            `;
            console.log("Executando a instrução SQL: \n" + instrucaoUsuario);
            return database.executar(instrucaoUsuario);
        });
}

module.exports = {
    autenticar,
    cadastrar
};