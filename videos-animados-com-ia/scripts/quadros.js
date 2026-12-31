// folha de contato: node quadros.js out/folha.jpg colunas 0 0.5 1 ...
//   ou de tempos em tempos: node quadros.js out/folha.jpg 6 0:9:0.5    capa: node quadros.js out/capa.jpg capa
const abre = require('./navegador.js'), fs = require('fs');
(async () => {
  const [, , out, cols, ...r] = process.argv, { p, fecha } = await abre();
  const ts = r.flatMap(x => { if (!x.includes(':')) return [+x]; const [a, b, s] = x.split(':').map(Number), o = []; for (let t = a; t < b - 1e-6; t += s) o.push(+t.toFixed(3)); return o; });
  const d = await p.evaluate(({ ts, cols }) => {
    const K = document.getElementById('cv'); if (cols === 'capa') { renderAt(0, { capa: 1 }); return K.toDataURL('image/jpeg', .92); }
    const s = ts.length > 1 ? .3 : 1, a = document.createElement('canvas'); a.width = 1080 * s * Math.min(+cols, ts.length); a.height = 1920 * s * Math.ceil(ts.length / cols); const g = a.getContext('2d');
    ts.forEach((t, i) => { renderAt(t); const x = (i % cols) * 1080 * s, y = (i / cols | 0) * 1920 * s; g.drawImage(K, x, y, 1080 * s, 1920 * s); if (ts.length > 1) { g.fillStyle = '#000'; g.fillRect(x, y, 74, 26); g.fillStyle = '#ff0'; g.font = '20px sans-serif'; g.fillText(t.toFixed(2), x + 5, y + 20); } });
    return a.toDataURL('image/jpeg', .86);
  }, { ts, cols });
  fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); await fecha(); console.log(out);
})();
