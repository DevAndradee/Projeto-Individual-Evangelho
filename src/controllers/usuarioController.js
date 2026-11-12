var usuarioModel = require("../models/usuarioModel");

function autenticar(req, res) {
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    if (email == undefined) {
        res.status(400).send("Seu email está undefined!");
    } else if (senha == undefined) {
        res.status(400).send("Sua senha está indefinida!");
    } else {

        usuarioModel.autenticar(email, senha)
            .then(
                function (resultadoAutenticar) {
                    console.log(`\nResultados encontrados: ${resultadoAutenticar.length}`);
                    console.log(`Resultados: ${JSON.stringify(resultadoAutenticar)}`); // transforma JSON em String

                    if (resultadoAutenticar.length == 1) {
                        console.log(resultadoAutenticar);

                        req.session.usuario = {
                            id: resultadoAutenticar[0].id,
                            email: resultadoAutenticar[0].email,
                            nome: resultadoAutenticar[0].nome
                        };

                        res.json({
                            id: resultadoAutenticar[0].id,
                            email: resultadoAutenticar[0].email,
                            nome: resultadoAutenticar[0].nome
                        });
                    } else if (resultadoAutenticar.length == 0) {
                        res.status(403).send("Email e/ou senha inválido(s)");
                    } else {
                        res.status(403).send("Mais de um usuário com o mesmo login e senha!");
                    }
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log("\nHouve um erro ao realizar o login! Erro: ", erro.sqlMessage);
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }

}

function cadastrar(req, res) {
    var nome = req.body.nomeServer;
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;
    var confirmacaoSenha = req.body.confirmacaoSenhaServer;

    if (typeof nome !== "string" || nome.trim().length < 3 || nome.trim().length > 50) {
        return res.status(400).send("O nome deve conter entre 3 e 50 caracteres.");
    }

    if (typeof email !== "string" || email.length > 50 || !/^[^\s@]+@[^\s@]+\.com$/i.test(email.trim())) {
        return res.status(400).send("E-mail inválido. Use um endereço com '@' e final '.com'.");
    }

    if (typeof senha !== "string" || senha.length < 8 || senha.length > 50) {
        return res.status(400).send("A senha deve ter entre 8 e 50 caracteres.");
    }

    if (typeof confirmacaoSenha !== "string" || senha !== confirmacaoSenha) {
        return res.status(400).send("A confirmação de senha deve ser igual à senha.");
    }

    usuarioModel.cadastrar(nome.trim(), email.trim(), senha)
        .then(
            function (resultado) {
                res.json(resultado);
            }
        ).catch(
            function (erro) {
                console.log(erro);
                console.log(
                    "\nHouve um erro ao realizar o cadastro! Erro: ",
                    erro.sqlMessage
                );
                res.status(500).json(erro.sqlMessage);
            }
        );
}

module.exports = {
    autenticar,
    cadastrar
}