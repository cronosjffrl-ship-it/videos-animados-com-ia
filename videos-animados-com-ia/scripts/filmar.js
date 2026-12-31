// node filmar.js out/video.mp4 [processos]   filma tudo a 30 quadros por segundo e junta com out/mix.wav
// node filmar.js --parte ini fim arquivo     (uso interno: um pedaço)
const { spawn } = require('child_process'), fs = require('fs'), path = require('path');
const roda = (c, a) => new Promise((ok, no) => spawn(c, a, { stdio: ['ignore', 'inherit', 'inherit'] }).on('close', k => k ? no(new Error(c + ' saiu com ' + k)) : ok()));
(async () => {
  if (process.argv[2] === '--parte') {
    const [, , , A, B, out] = process.argv, { p, fecha } = await require('./navegador.js')();
    const f = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-vf', 'scale=out_range=tv', '-threads', '2', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = +A; i < +B; i++) {
      const d = await p.evaluate(i => { renderAt(i / 30); return document.getElementById('cv').toDataURL('image/jpeg', .93); }, i);
      if (!f.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => f.stdin.once('drain', r));
    }
    f.stdin.end(); await new Promise((ok, no) => f.on('close', k => k ? no(new Error('ffmpeg ' + k)) : ok())); return fecha();
  }
  const out = process.argv[2] || 'out/video.mp4', n = +process.argv[3] || 4, D = JSON.parse(fs.readFileSync('cues.json', 'utf8')).dur, N = Math.round(D * 30), t0 = Date.now();
  if (!fs.existsSync('out/mix.wav')) throw new Error('Falta out/mix.wav: rode python mixar.py');
  const P = [...Array(n).keys()].map(i => `out/p${i}.mp4`);
  await Promise.all(P.map((f, i) => roda(process.execPath, [__filename, '--parte', Math.floor(N * i / n), Math.floor(N * (i + 1) / n), f])));
  fs.writeFileSync('out/lista.txt', P.map(f => `file '${path.basename(f)}'`).join('\n'));
  await roda('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', 'out/lista.txt', '-i', 'out/mix.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-t', String(D), '-movflags', '+faststart', out]);
  [...P, 'out/lista.txt'].forEach(f => fs.unlinkSync(f)); console.log(`${out}: ${N} quadros em ${Math.round((Date.now() - t0) / 1000)} s`);
})().catch(e => { console.error(e.message); process.exit(1); });
