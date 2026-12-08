// IronFit Academia - servidor Express com EJS

const express = require('express');
const path = require('path');
const routes = require('./routes/tarefaRoutes');

const app = express();
const PORT = 3000;

// Configuração do EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware para ler dados de formulários
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Arquivos estáticos (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Rotas
app.use('/', routes);

// Rota inicial
app.get('/', (req, res) => {
  res.redirect('/treinos');
});

app.listen(PORT, () => {
  console.log(`IronFit Academia rodando em http://localhost:${PORT}`);
});
