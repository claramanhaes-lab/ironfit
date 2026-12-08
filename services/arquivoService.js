// Serviço de armazenamento: lê e grava as tarefas no arquivo JSON (data/tarefas.json)

const fs = require('fs');
const path = require('path');

const ARQUIVO = path.join(__dirname, '..', 'data', 'tarefas.json');

// Lê todas as tarefas do arquivo JSON
function lerTarefas(callback) {
  fs.readFile(ARQUIVO, 'utf8', (erro, conteudo) => {
    if (erro) {
      // Se o arquivo ainda não existir, começa com uma lista vazia
      return callback(null, []);
    }
    try {
      const tarefas = JSON.parse(conteudo);
      callback(null, tarefas);
    } catch (parseErro) {
      callback(parseErro);
    }
  });
}

// Grava a lista de tarefas no arquivo JSON
function gravarTarefas(tarefas, callback) {
  fs.writeFile(ARQUIVO, JSON.stringify(tarefas, null, 2), 'utf8', (erro) => {
    callback(erro);
  });
}

module.exports = { lerTarefas, gravarTarefas };
