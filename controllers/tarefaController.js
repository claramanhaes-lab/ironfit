// Controllers: cada função é um callback usado pelas rotas do Express

const { lerTarefas, gravarTarefas } = require('../services/arquivoService');

// POST /treinos - Cadastrar um novo treino
function criarTarefa(req, res) {
  const { titulo, descricao } = req.body;

  if (!titulo || titulo.trim() === '') {
    return res.status(400).render('erro', {
      mensagem: 'O título do treino é obrigatório.'
    });
  }

  lerTarefas((erro, tarefas) => {
    if (erro) {
      return res.status(500).render('erro', {
        mensagem: 'Erro ao ler o arquivo de treinos.'
      });
    }

    const novaTarefa = {
      id: Date.now(),
      titulo: titulo.trim(),
      descricao: (descricao || '').trim(),
      concluida: false
    };

    tarefas.push(novaTarefa);

    gravarTarefas(tarefas, (erroGravacao) => {
      if (erroGravacao) {
        return res.status(500).render('erro', {
          mensagem: 'Erro ao gravar o treino no arquivo.'
        });
      }
      res.redirect('/treinos');
    });
  });
}

// GET /treinos - Listar todos os treinos
function listarTarefas(req, res) {
  lerTarefas((erro, tarefas) => {
    if (erro) {
      return res.status(500).render('erro', {
        mensagem: 'Erro ao ler o arquivo de treinos.'
      });
    }
    res.render('index', { tarefas });
  });
}

// GET /treinos/:id - Consultar um treino específico
function obterTarefa(req, res) {
  const id = Number(req.params.id);

  lerTarefas((erro, tarefas) => {
    if (erro) {
      return res.status(500).render('erro', {
        mensagem: 'Erro ao ler o arquivo de treinos.'
      });
    }

    const tarefa = tarefas.find((t) => t.id === id);

    if (!tarefa) {
      return res.status(404).render('erro', {
        mensagem: 'Treino não encontrado.'
      });
    }

    res.render('detalhe', { tarefa });
  });
}

// GET /treinos/:id/editar - Formulário de edição
function formularioEditar(req, res) {
  const id = Number(req.params.id);

  lerTarefas((erro, tarefas) => {
    if (erro) {
      return res.status(500).render('erro', {
        mensagem: 'Erro ao ler o arquivo de treinos.'
      });
    }

    const tarefa = tarefas.find((t) => t.id === id);

    if (!tarefa) {
      return res.status(404).render('erro', {
        mensagem: 'Treino não encontrado.'
      });
    }

    res.render('editar', { tarefa });
  });
}

// POST /treinos/:id - Atualizar um treino
function atualizarTarefa(req, res) {
  const id = Number(req.params.id);
  const { titulo, descricao, concluida } = req.body;

  lerTarefas((erro, tarefas) => {
    if (erro) {
      return res.status(500).render('erro', {
        mensagem: 'Erro ao ler o arquivo de treinos.'
      });
    }

    const indice = tarefas.findIndex((t) => t.id === id);

    if (indice === -1) {
      return res.status(404).render('erro', {
        mensagem: 'Treino não encontrado.'
      });
    }

    if (!titulo || titulo.trim() === '') {
      return res.status(400).render('erro', {
        mensagem: 'O título do treino é obrigatório.'
      });
    }

    tarefas[indice] = {
      id,
      titulo: titulo.trim(),
      descricao: (descricao || '').trim(),
      concluida: concluida === 'on' || concluida === 'true'
    };

    gravarTarefas(tarefas, (erroGravacao) => {
      if (erroGravacao) {
        return res.status(500).render('erro', {
          mensagem: 'Erro ao gravar o treino no arquivo.'
        });
      }
      res.redirect('/treinos');
    });
  });
}

// POST /treinos/:id/excluir - Excluir um treino
function excluirTarefa(req, res) {
  const id = Number(req.params.id);

  lerTarefas((erro, tarefas) => {
    if (erro) {
      return res.status(500).render('erro', {
        mensagem: 'Erro ao ler o arquivo de treinos.'
      });
    }

    const novasTarefas = tarefas.filter((t) => t.id !== id);

    gravarTarefas(novasTarefas, (erroGravacao) => {
      if (erroGravacao) {
        return res.status(500).render('erro', {
          mensagem: 'Erro ao gravar o arquivo de treinos.'
        });
      }
      res.redirect('/treinos');
    });
  });
}

// POST /treinos/:id/concluir - Alternar status de concluído
function alternarConcluida(req, res) {
  const id = Number(req.params.id);

  lerTarefas((erro, tarefas) => {
    if (erro) {
      return res.status(500).render('erro', {
        mensagem: 'Erro ao ler o arquivo de treinos.'
      });
    }

    const tarefa = tarefas.find((t) => t.id === id);

    if (!tarefa) {
      return res.status(404).render('erro', {
        mensagem: 'Treino não encontrado.'
      });
    }

    tarefa.concluida = !tarefa.concluida;

    gravarTarefas(tarefas, (erroGravacao) => {
      if (erroGravacao) {
        return res.status(500).render('erro', {
          mensagem: 'Erro ao gravar o treino no arquivo.'
        });
      }
      res.redirect('/treinos');
    });
  });
}

module.exports = {
  criarTarefa,
  listarTarefas,
  obterTarefa,
  formularioEditar,
  atualizarTarefa,
  excluirTarefa,
  alternarConcluida
};
