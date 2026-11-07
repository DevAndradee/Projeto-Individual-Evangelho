var path = require("path");
var ambiente_processo = process.env.AMBIENTE_PROCESSO || "desenvolvimento";
var caminho_env = path.join(
    __dirname,
    ambiente_processo === "producao" ? ".env" : ".env.dev"
);

require("dotenv").config({ path: caminho_env, override: false });

var express = require("express");
var cors = require("cors");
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
app.use(express.static(path.join(__dirname, "public")));

app.use("/api", indexRouter);
app.use("/usuarios", usuarioRouter);
app.use("/avisos", avisosRouter);
app.use("/quiz", quizRouter);
app.use("/devocional", devocionalRouter);

app.listen(PORTA_APP, function () {
    console.log(`Servidor do projeto iniciado em http://${HOST_APP}:${PORTA_APP}`);
});
