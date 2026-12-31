// Acha peças encavaladas que piscam (duas faces no mesmo plano). Rode antes de filmar em 3D:
//   node piscada.js            Só siga com "0 instantes com piscada".
// Desenha o mesmo instante duas vezes, com a câmera um fio de cabelo ao lado: superfície boa quase não muda.
(async () => {
  const { p, fecha } = await require('./navegador.js')();
  const r = await p.evaluate(() => {
    const cv = document.createElement('canvas'), nx = cv.width = 540, ny = cv.height = 960, x = cv.getContext('2d', { willReadFrequently: true }), orig = M3.desenha, ruins = []; let e = 0, n = 0;
    M3.desenha = S => orig({ ...S, cam: { ...S.cam, giro: (S.cam.giro || 0) + e, alto: (S.cam.alto || 0) + e * .7 } });
    const pega = t => { renderAt(t, { nocap: 1 }); x.drawImage(M3.canvas, 0, 0, nx, ny); return x.getImageData(0, 0, nx, ny).data; };
    for (let t = 0; t < CUES.dur; t += .5) {
      n++; e = 0; const A = pega(t), g = new Uint16Array(54 * 96);
      for (e of [1.1e-4, -1.7e-4]) { const B = pega(t); for (let i = 0; i < nx * ny; i++) if (Math.abs(A[i * 4] - B[i * 4]) + Math.abs(A[i * 4 + 1] - B[i * 4 + 1]) + Math.abs(A[i * 4 + 2] - B[i * 4 + 2]) > 60) g[(i / nx / 10 | 0) * 54 + (i % nx / 10 | 0)]++; }
      let m = 0, k = 0; g.forEach((v, i) => { if (v > m) { m = v; k = i; } }); if (m >= 80) ruins.push(`${t.toFixed(1)} s perto de x=${k % 54 * 20} y=${(k / 54 | 0) * 20}`);
    }
    return { ruins, n };
  });
  r.ruins.forEach(q => console.log(q)); console.log(`${r.ruins.length} de ${r.n} instantes com piscada`); await fecha();
})();
