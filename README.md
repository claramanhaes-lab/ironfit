# IronFit Academia 🏋️

Sistema de gerenciamento de treinos com CRUD completo.

## Requisitos
- Node.js

## Como rodar
```bash
cd ironfit
npm install
npm start
```

Acesse http://localhost:3000

## Rotas
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /treinos | Lista todos os treinos |
| GET | /treinos/novo | Formulário de cadastro |
| POST | /treinos | Cadastra um treino |
| GET | /treinos/:id | Consulta um treino |
| GET | /treinos/:id/editar | Formulário de edição |
| POST | /treinos/:id | Atualiza um treino |
| POST | /treinos/:id/concluir | Marca/desmarca concluído |
| POST | /treinos/:id/excluir | Exclui um treino |

## Estrutura
- `server.js` — servidor Express
- `routes/tarefaRoutes.js` — rotas (callbacks dos controllers)
- `controllers/tarefaController.js` — callbacks que tratam as requisições
- `services/arquivoService.js` — leitura/escrita do JSON com callbacks
- `views/` — páginas EJS
- `public/css/` — estilos
- `data/tarefas.json` — armazenamento dos treinos
