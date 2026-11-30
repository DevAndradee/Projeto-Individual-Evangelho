var devocionalModel = require("../models/devocionalModel");

var ranks = [
  { nome: "Semente da Fé", minimo: 0 },
  { nome: "Discípulo", minimo: 3 },
  { nome: "Guardião da Palavra", minimo: 7 },
  { nome: "Servo Fiel", minimo: 15 },
  { nome: "Líder Espiritual", minimo: 30 },
  { nome: "Mestre da Palavra", minimo: 60 }
];

function obterDataLocalDeHoje() {
  var dataAtual = new Date();
  var anoAtual = dataAtual.getFullYear();
  var mesAtual = String(dataAtual.getMonth() + 1).padStart(2, "0");
  var diaAtual = String(dataAtual.getDate()).padStart(2, "0");
  return anoAtual + "-" + mesAtual + "-" + diaAtual;
}

function calcularResumoMensal(registros, dataDeHoje) {
  var inicioMes = dataDeHoje.slice(0, 7);
  var datasConcluidasNoMes = registros.map(function (registro) {
    var dataDoRegistro = registro.data_conclusao || registro.data;
    return String(dataDoRegistro).slice(0, 10);
  }).filter(function (data, indice, lista) {
    return data.slice(0, 7) === inicioMes && data <= dataDeHoje && lista.indexOf(data) === indice;
  });
  var hojeFeito = datasConcluidasNoMes.indexOf(dataDeHoje) !== -1;

  return {
    hojeFeito: hojeFeito,
    devocoesNoMes: datasConcluidasNoMes.length
  };
}

function calcularSequenciaDeDevocoes(registrosConcluidos) {
  var datasConcluidas = registrosConcluidos.map(function (registro) {
    var dataDoRegistro = registro.data_conclusao || registro.data;
    return String(dataDoRegistro).slice(0, 10);
  }).filter(function (data, indice, lista) { return lista.indexOf(data) === indice; });

  var conjuntoDeDatasConcluidas = {};
  datasConcluidas.forEach(function (data) { conjuntoDeDatasConcluidas[data] = true; });
  
  var dataDeHoje = obterDataLocalDeHoje();
  function formatarDataLocal(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  var dataDaSequencia = new Date(dataDeHoje + "T00:00:00");
  if (!conjuntoDeDatasConcluidas[dataDeHoje]) dataDaSequencia.setDate(dataDaSequencia.getDate() - 1);
  var sequenciaAtual = 0;

  while (conjuntoDeDatasConcluidas[formatarDataLocal(dataDaSequencia)]) {
    sequenciaAtual++;
    dataDaSequencia.setDate(dataDaSequencia.getDate() - 1);
  }

  var maiorSequencia = 0;
  var sequenciaEncontrada = 0;
  var datasEmOrdem = datasConcluidas.slice().sort();
  var dataAnterior = null;
  datasEmOrdem.forEach(function (dataAtual) {
    if (dataAnterior) {
      var dataAtualLocal = new Date(dataAtual + "T00:00:00");
      var dataAnteriorLocal = new Date(dataAnterior + "T00:00:00");
      var diferencaEmDias = Math.round((dataAtualLocal - dataAnteriorLocal) / 86400000);
      sequenciaEncontrada = diferencaEmDias === 1 ? sequenciaEncontrada + 1 : 1;
    } else {
      sequenciaEncontrada = 1;
    }
    maiorSequencia = Math.max(maiorSequencia, sequenciaEncontrada);
    dataAnterior = dataAtual;
  });

  return { atual: sequenciaAtual, maior: maiorSequencia, total: datasConcluidas.length };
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
  var idUsuario = Number(req.session.usuario.id);
  if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
    res.status(401).json({ mensagem: "Faça login para continuar." });
    return null;
  }
  return idUsuario;
}

function montarResumo(idUsuario) {
  return devocionalModel.listarRegistros(idUsuario).then(function (registros) {
    var sequenciaDeDevocoes = calcularSequenciaDeDevocoes(registros);
    var rank = obterRank(sequenciaDeDevocoes.total);
    var dataDeHoje = obterDataLocalDeHoje();
    var resumoMensal = calcularResumoMensal(registros, dataDeHoje);
    var progresso = rank.objetivo === rank.minimo ? 100 : Math.round(((sequenciaDeDevocoes.total - rank.minimo) / (rank.objetivo - rank.minimo)) * 100);
    return {
      palavra: devocionalModel.buscarMensagemPorData(dataDeHoje),
      data: dataDeHoje,
      hojeFeito: resumoMensal.hojeFeito,
      sequenciaAtual: sequenciaDeDevocoes.atual,
      maiorSequencia: sequenciaDeDevocoes.maior,
      totalDevocoes: sequenciaDeDevocoes.total,
      devocoesNoMes: resumoMensal.devocoesNoMes,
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
  devocionalModel.concluirDevocao(idUsuario, obterDataLocalDeHoje())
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
