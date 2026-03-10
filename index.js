const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end('<h1>Mon projet fonctionne !</h1>');
});

server.listen(3000, () => {
  console.log('Serveur lancé sur http://localhost:3000');
});
