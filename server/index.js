// 1️⃣ Importa o módulo HTTP nativo do Node
const http = require('http');

// 2️⃣ Define a porta que o servidor vai "ouvir"
const PORT = 3000;

// 3️⃣ Cria o servidor
const server = http.createServer((req, res) => {
  // req = objeto que contém informações da requisição
  // res = objeto usado para enviar a resposta

  // 4️⃣ Define o cabeçalho da resposta (status e tipo do conteúdo)
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  // 5️⃣ Escreve o conteúdo da resposta
  res.write('Olá! Esse é meu servidor Node.js básico.');

  // 6️⃣ Finaliza a resposta
  res.end();
});

// 7️⃣ Inicia o servidor na porta definida
server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
