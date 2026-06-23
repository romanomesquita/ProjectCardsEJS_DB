// Importa os módulos necessários
const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

const app = express();

// CONFIGURAÇÃO ESSENCIAL DO EJS: Avisa o Express para usar o EJS como motor de visualização
app.set("view engine", "ejs");
// Define que a pasta contendo os arquivos HTML/EJS se chama 'views'
app.set("views", path.join(__dirname, "views"));

// Define a pasta 'public' para guardar arquivos estáticos (CSS, Imagens, etc.)
app.use(express.static(path.join(__dirname, "public")));

// Cria a conexão com o banco de dados SQL
const banco = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root", // Insira sua senha real do banco aqui
  database: "projetoCards",
});

// Rota principal do site (A rota "/" agora entrega a página visual completa)
app.get("/", async (requisicao, resposta) => {
  try {
    // Busca todas as linhas da tabela do banco de dados
    const [linhas] = await banco.query("SELECT * FROM cards");

    // O comando 'render' renderiza o arquivo 'index.ejs' e passa o objeto { listaCards: linhas } para dentro dele
    return resposta.render("index", { listaCards: linhas });
  } catch (erro) {
    console.error("Erro ao carregar dados:", erro);
    // Em caso de erro, envia uma resposta simples de texto
    return resposta.status(500).send("Erro interno ao carregar a página.");
  }
});

// Inicia o servidor na porta 3000
const PORTA = 3000;
app.listen(PORTA, () => {
  console.log(`Servidor EJS rodando em http://localhost:${PORTA}`);
});
