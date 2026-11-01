var devocionalModel = require("../models/devocionalModel");

var ranks = [
  { nome: "Semente da Fé", minimo: 0 },
  { nome: "Discípulo", minimo: 3 },
  { nome: "Guardião da Palavra", minimo: 7 },
  { nome: "Servo Fiel", minimo: 15 },
  { nome: "Líder Espiritual", minimo: 30 },
  { nome: "Mestre da Palavra", minimo: 60 }
];

function dataHoje() {
  var hoje = new Date();
  var ano = hoje.getFullYear();
  var mes = String(hoje.getMonth() + 1).padStart(2, "0");
  var dia = String(hoje.getDate()).padStart(2, "0");
  return ano + "-" + mes + "-" + dia;
}

function calcularSequencias(registros) {
  var datas = registros.map(function (registro) {
    var valor = registro.data_conclusao || registro.data;
    return String(valor).slice(0, 10);
  }).filter(function (valor, indice, lista) { return lista.indexOf(valor) === indice; });

  var conjunto = {};
  datas.forEach(function (data) { conjunto[data] = true; });
  var hoje = dataHoje();
  var cursor = new Date(hoje + "T00:00:00Z");
  if (!conjunto[hoje]) cursor.setUTCDate(cursor.getUTCDate() - 1);
  var atual = 0;

  while (conjunto[cursor.toISOString().slice(0, 10)]) {
    atual++;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  var maior = 0;
  var sequencia = 0;
  var ordem = datas.slice().sort();
  var anterior = null;
  ordem.forEach(function (data) {
    if (anterior) {
      var atualData = new Date(data + "T00:00:00Z");
      var anteriorData = new Date(anterior + "T00:00:00Z");
      var diferenca = (atualData - anteriorData) / 86400000;
      sequencia = diferenca === 1 ? sequencia + 1 : 1;
    } else {
      sequencia = 1;
    }
    maior = Math.max(maior, sequencia);
    anterior = data;
  });

  return { atual: atual, maior: maior, total: datas.length };
}

function obterRank(total) {
  var atual = ranks[0];
  var proximo = null;
  for (var i = 0; i < ranks.length; i++) {
    if (total >= ranks[i].minimo) atual = ranks[i]; else { proximo = ranks[i]; break; }
  }
  return { rank: atual.nome, proximo: proximo ? proximo.nome : null, minimo: atual.minimo, objetivo: proximo ? proximo.minimo : total };
}

function validarId(req, res) {
  var idUsuario = Number(req.query.idUsuario || req.body.idUsuario);
  if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
    res.status(400).json({ mensagem: "Informe um usuário válido." });
    return null;
  }
  return idUsuario;
}

function montarResumo(idUsuario) {
  return devocionalModel.listarRegistros(idUsuario).then(function (registros) {
    var sequencias = calcularSequencias(registros);
    var rank = obterRank(sequencias.total);
    var hoje = dataHoje();
    var hojeFeito = registros.some(function (registro) {
      return String(registro.data_conclusao).slice(0, 10) === hoje;
    });
    var progresso = rank.objetivo === rank.minimo ? 100 : Math.round(((sequencias.total - rank.minimo) / (rank.objetivo - rank.minimo)) * 100);
    return {
      palavra: devocionalModel.buscarMensagemPorData(hoje),
      data: hoje,
      hojeFeito: hojeFeito,
      sequenciaAtual: sequencias.atual,
      maiorSequencia: sequencias.maior,
      totalDevocoes: sequencias.total,
      rank: rank.rank,
      proximoRank: rank.proximo,
      progressoRank: Math.max(0, Math.min(100, progresso)),
      listaRanks: ranks
    };
  });
}

function buscarResumoHoje(req, res) {
  var idUsuario = validarId(req, res);
  if (!idUsuario) return;
  montarResumo(idUsuario)
    .then(function (resumo) { res.json(resumo); })
    .catch(function (erro) { console.error(erro); res.status(500).json({ mensagem: "Não foi possível carregar a devoção." }); });
}

function concluirDevocional(req, res) {
  var idUsuario = validarId(req, res);
  if (!idUsuario) return;
  devocionalModel.concluir(idUsuario, dataHoje())
    .then(function () { return montarResumo(idUsuario); })
    .then(function (resumo) { res.status(201).json(resumo); })
    .catch(function (erro) { console.error(erro); res.status(500).json({ mensagem: "Não foi possível registrar a devoção." }); });
}

function buscarHistorico(req, res) {
  var idUsuario = validarId(req, res);
  if (!idUsuario) return;
  devocionalModel.listarHistorico(idUsuario)
    .then(function (historico) { res.json(historico); })
    .catch(function (erro) { console.error(erro); res.status(500).json({ mensagem: "Não foi possível carregar o histórico." }); });
}

module.exports = { buscarResumoHoje, concluirDevocional, buscarHistorico };
