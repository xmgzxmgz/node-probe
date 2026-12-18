const http = require('http');
const os = require('os');
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  const cpus = os.cpus();
  const mem = process.memoryUsage();
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: true, service: 'node-probe', timestamp: new Date().toISOString(), uptime: process.uptime(), cpu: { count: cpus.length, model: cpus[0] ? cpus[0].model : null, loadavg: os.loadavg() }, mem: { total: os.totalmem(), free: os.freemem(), rss: mem.rss, heapUsed: mem.heapUsed, heapTotal: mem.heapTotal }, platform: os.platform(), arch: os.arch(), node: process.version }, null, 2));
}).listen(port, () => console.log('node-probe listening on ' + port));
