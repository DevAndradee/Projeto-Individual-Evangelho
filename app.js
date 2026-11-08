var path = require("path");
var ambiente_processo = process.env.AMBIENTE_PROCESSO || "desenvolvimento";
var caminho_env = path.join(
    __dirname,
    ambiente_processo === "producao" ? ".env" : ".env.dev"
);

require("dotenv").config({ path: caminho_env, override: false });

var express = require("express");
var cors = require("cors");
var session = require("express-session");
var app = express();
var PORTA_APP = process.env.APP_PORT || 3000;
var HOST_APP = process.env.APP_HOST || "localhost";

var indexRouter = require("./src/routes/index");
var usuarioRouter = require("./src/routes/usuarios");
var avisosRouter = require("./src/routes/avisos");
var quizRouter = require("./src/routes/quiz");
var devocionalRouter = require("./src/routes/devocional");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(session({
    secret: process.env.SESSION_SECRET || "projeto-fe-em-deus-sessao-local",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 8
    }
}));

var paginasPrivadas = /^\/(?:paginadeEntrada|devocional|dashboard|geralquiz|quiz(?:-[^.]+)?)\.html$/i;
app.use(function (req, res, next) {
    if (paginasPrivadas.test(req.path) && !req.session.usuario) {
        return res.redirect("/login.html");
    }
    next();
});

app.use(express.static(path.join(__dirname, "public")));

function exigirAutenticacao(req, res, next) {
    if (!req.session.usuario) {
        return res.status(401).json({ mensagem: "Faça login para continuar." });
    }
    next();
}

app.use("/api", indexRouter);
app.use("/usuarios", usuarioRouter);
app.use("/avisos", avisosRouter);
app.use("/quiz", exigirAutenticacao, quizRouter);
app.use("/devocional", exigirAutenticacao, devocionalRouter);

app.listen(PORTA_APP, function () {
    console.log(`Servidor do projeto iniciado em http://${HOST_APP}:${PORTA_APP}`);
});
