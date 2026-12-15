const express = require("express");
const path = require("path");
const https = require("https");

const app = express();
const PORT = process.env.PORT || 3000;

// Servir arquivos estáticos e permitir URLs limpas sem extensão .html
app.use(express.static(__dirname, { extensions: ["html"] }));

// Rotas institucionais e legais (LGPD & Meta App Review)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/privacidade", (req, res) => {
  res.sendFile(path.join(__dirname, "privacidade.html"));
});
app.get("/privacidade/", (req, res) => res.redirect(301, "/privacidade"));

app.get("/termos", (req, res) => {
  res.sendFile(path.join(__dirname, "termos.html"));
});
app.get("/termos/", (req, res) => res.redirect(301, "/termos"));

app.get("/exclusao-de-dados", (req, res) => {
  res.sendFile(path.join(__dirname, "exclusao-de-dados.html"));
});
app.get("/exclusao-de-dados/", (req, res) => res.redirect(301, "/exclusao-de-dados"));

function pingServer() {
  https.get("https://segmenta-ofront.onrender.com", (res) => {
    console.log(`Ping enviado - Status: ${res.statusCode} - ${new Date().toLocaleTimeString()}`);
  }).on("error", (err) => {
    console.error("Erro no ping:", err.message);
  });

  https.get("https://api-badbons-app.onrender.com/ping", (res) => {
    console.log(`Ping enviado - Status: ${res.statusCode} - ${new Date().toLocaleTimeString()}`);
  }).on("error", (err) => {
    console.error("Erro no ping:", err.message);
  });
}

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);

  // Executa um ping ao iniciar
  pingServer();

  // Executa a cada 1 minuto
  setInterval(pingServer, 49000);
});
