const http = require('node:http');
const { reply } = require('./bot');
const server = http.createServer(async (req, res) => {
  const send = (status, data) => { res.writeHead(status, {'Content-Type':'application/json; charset=utf-8'}); res.end(JSON.stringify(data)); };
  if (req.method === 'GET' && req.url === '/health') return send(200, {status:'ok'});
  if (req.method !== 'POST' || req.url !== '/webhook') return send(404, {error:'Ruta no encontrada'});
  let body = '';
  try {
    for await (const chunk of req) {
      body += chunk;
      if (Buffer.byteLength(body) > 16384) return send(413, {error:'Solicitud demasiado grande'});
    }
    const data = JSON.parse(body);
    if (!data || typeof data.message !== 'string' || !data.message.trim()) return send(400, {error:'Se requiere message'});
    return send(200, {reply:reply(data.message), mode:'simulation'});
  } catch { return send(400, {error:'JSON inválido'}); }
});
if (require.main === module) server.listen(process.env.PORT || 3000, '127.0.0.1', () => console.log('Demo local en http://127.0.0.1:' + (process.env.PORT || 3000)));
module.exports = server;
