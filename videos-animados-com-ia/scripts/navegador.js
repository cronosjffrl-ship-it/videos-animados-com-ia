// abre o motor (web/) num Chromium sem janela, por um servidor local que só esta máquina enxerga
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const RAIZ = __dirname, TIPO = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg' };
module.exports = async () => {
  const srv = http.createServer((q, s) => {
    if (q.url === '/favicon.ico') { s.writeHead(204); return s.end(); }
    const f = path.normalize(path.join(RAIZ, decodeURIComponent(q.url.split('?')[0])));
    if (!f.startsWith(RAIZ) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); }
    s.setHeader('Content-Type', TIPO[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(s);
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  // tenta o Chromium do Playwright; se ele não foi baixado, usa o Chrome que a máquina já tem (na nuvem do Claude ele costuma vir pronto)
  let b, erro;
  const prontos = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].filter(f => f && fs.existsSync(f)).map(f => ({ executablePath: f }));
  for (const o of [process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}, ...prontos, { channel: 'chrome' }, { channel: 'msedge' }]) { try { b = await chromium.launch(o); break; } catch (e) { erro = erro || e; } }
  if (!b) throw erro;
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('console', m => { if (!/GPU stall|GL Driver/.test(m.text())) console.log('>', m.text()); });
  p.on('pageerror', e => { console.log('ERRO NA CENA:', e.stack); process.exit(1); });
  await p.goto(`http://127.0.0.1:${srv.address().port}/web/index.html`);
  await p.waitForFunction('window.ready===1', null, { timeout: 30000 });
  return { p, fecha: async () => { await b.close(); srv.close(); } };
};
