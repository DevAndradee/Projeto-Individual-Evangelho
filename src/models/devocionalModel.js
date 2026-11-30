var database = require("../database/config");

var mensagens = [
  { titulo: "A paz que permanece", versiculo: "O Senhor fará que sejas bênção em todo lugar em que pores a planta do teu pé.", referencia: "Deuteronômio 28:6", reflexao: "Comece este dia confiando que Deus acompanha cada passo. A presença dele transforma rotinas comuns em oportunidades de fé.", oracao: "Senhor, guia meus pensamentos e minhas decisões hoje. Que eu perceba a tua presença em cada momento." },
  { titulo: "Renovado pela esperança", versiculo: "Os que esperam no Senhor renovarão as suas forças.", referencia: "Isaías 40:31", reflexao: "Esperar não é ficar parado: é permanecer firme enquanto Deus prepara o caminho. Peça forças para continuar com esperança.", oracao: "Deus, renova minhas forças e ajuda-me a confiar no teu tempo." },
  { titulo: "Luz para o caminho", versiculo: "Lâmpada para os meus pés é a tua palavra e luz para o meu caminho.", referencia: "Salmos 119:105", reflexao: "A Palavra orienta decisões grandes e pequenas. Leia-a com calma, escute o Espírito e dê o próximo passo em obediência.", oracao: "Pai, ilumina minhas escolhas e fala ao meu coração através da tua Palavra." },
  { titulo: "Coragem no presente", versiculo: "Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus.", referencia: "Isaías 41:10", reflexao: "A coragem cristã não nasce da ausência de desafios, mas da certeza de que não caminhamos sozinhos.", oracao: "Senhor, fortalece meu coração e ajuda-me a enfrentar hoje sem medo." },
  { titulo: "O cuidado do Pai", versiculo: "Entregue o seu caminho ao Senhor; confie nele, e ele agirá.", referencia: "Salmos 37:5", reflexao: "Entregar o caminho não significa desistir, mas agir com confiança, sabendo que Deus cuida do que está fora do nosso alcance.", oracao: "Deus, entrego a ti minhas preocupações e confio na tua direção." },
  { titulo: "Um coração grato", versiculo: "Em tudo daí graças, porque esta é a vontade de Deus em Cristo Jesus para convosco.", referencia: "1 Tessalonicenses 5:18", reflexao: "A gratidão muda o olhar. Mesmo em dias difíceis, há sinais da bondade de Deus pelos quais podemos agradecer.", oracao: "Senhor, abre meus olhos para reconhecer e celebrar todas as tuas bênçãos." },
  { titulo: "Amor que serve", versiculo: "Tudo o que fizerem, façam de todo o coração, como para o Senhor.", referencia: "Colossenses 3:23", reflexao: "Cada gesto pode ser uma expressão de fé quando é feito com propósito, amor e atenção ao próximo.", oracao: "Pai, ensina-me a servir com alegria e fazer tudo para a tua glória." },
  { titulo: "Descanso seguro", versiculo: "Vinde a mim, todos os que estais cansados, e eu vos aliviarei.", referencia: "Mateus 11:28", reflexao: "O descanso verdadeiro inclui parar, respirar e reconhecer a presença de Jesus diante das nossas cargas.", oracao: "Jesus, recebo o teu descanso e repouso em teu cuidado." },
  { titulo: "Firme na fé", versiculo: "Permanecei firmes, inabaláveis, sempre abundantes na obra do Senhor.", referencia: "1 Coríntios 15:58", reflexao: "Fidelidade diária constrói uma fé firme. A prática silenciosa da obediência também produz frutos eternos.", oracao: "Senhor, mantém-me firme e útil a tua obra em todas as circunstâncias." },
  { titulo: "Semeando paz", versiculo: "Bem-aventurados os pacificadores, porque serão chamados filhos de Deus.", referencia: "Mateus 5:9", reflexao: "A paz começa em decisões simples: ouvir antes de responder, perdoar, e procurar reconciliar.", oracao: "Deus, faz de mim instrumento da tua paz hoje." }
];

function buscarMensagemPorData(dataDaDevocao) {
  var dataInicialDoCiclo = new Date("2026-01-01T00:00:00Z");
  var dataAtualDaDevocao = new Date(dataDaDevocao + "T00:00:00Z");
  var milissegundosPorDia = 86400000;
  var diasDesdeInicioDoCiclo = Math.floor((dataAtualDaDevocao - dataInicialDoCiclo) / milissegundosPorDia);
  var indiceDaMensagem = ((diasDesdeInicioDoCiclo % mensagens.length) + mensagens.length) % mensagens.length;
  return mensagens[indiceDaMensagem];
}

function listarRegistros(idUsuario) {
  var instrucaoSql = "SELECT DATE_FORMAT(data_conclusao, '%Y-%m-%d') AS data_conclusao FROM registro_devocao WHERE fk_usuario = " + Number(idUsuario) + " ORDER BY data_conclusao DESC";
  return database.executar(instrucaoSql);
}

function concluirDevocao(idUsuario, dataDaConclusao) {
  var dataSegura = String(dataDaConclusao).replace(/'/g, "''");
  var instrucaoSql = "INSERT IGNORE INTO registro_devocao (fk_usuario, data_conclusao) VALUES (" + Number(idUsuario) + ", '" + dataSegura + "')";
  return database.executar(instrucaoSql);
}

function listarHistorico(idUsuario) {
  var instrucaoSql = "SELECT DATE_FORMAT(data_conclusao, '%Y-%m-%d') AS data FROM registro_devocao WHERE fk_usuario = " + Number(idUsuario) + " ORDER BY data_conclusao DESC LIMIT 30";
  return database.executar(instrucaoSql);
}

module.exports = { buscarMensagemPorData, listarRegistros, concluirDevocao, listarHistorico };
