const express = require("express");

const router = express.Router();

// Declaração das rotas do usuário
// Obtém a lista de usuarios
router.get("/", (req, res) => {
  res.json({ mensagem: "peguei a lista de usuarios" });
});

// Retornar a página de cadastro
router.get("/", (req, res) => {
  res.json({ mensagem: "Estou na página de cadastro" });
});


module.exports = router