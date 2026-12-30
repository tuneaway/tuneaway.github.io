/* Calcule les courbes de ressort de tokens.css (fonction CSS « linear() »). Usage : node tools/design/ressorts.mjs
   Ressort façon Apple : amortissement (1 = sans rebond) et réponse (s). La durée à écrire dans la transition est affichée. */
const spring = (z, resp, v0 = 0) => { const w = 2 * Math.PI / resp; return t => z >= 1 ? 1 - Math.exp(-w * t) * (1 + (w - v0) * t) : 1 - Math.exp(-z * w * t) * (Math.cos(w * Math.sqrt(1 - z * z) * t) + (z * w - v0) / (w * Math.sqrt(1 - z * z)) * Math.sin(w * Math.sqrt(1 - z * z) * t)); };
const settle = (f, eps) => { let last = 0; for (let t = 0; t < 3; t += .002) if (Math.abs(1 - f(t)) > eps) last = t; return last; };
for (const [name, z, r, n, eps] of [["--spring", 1, .38, 40, .004], ["--spring-2", .82, .36, 25, .002]]) {
  const f = spring(z, r), d = settle(f, eps), pts = Array.from({length: n + 1}, (_, i) => i === n ? 1 : +f(d * i / n).toFixed(4));
  console.log(`${name}  durée ${d.toFixed(2)} s\n  linear(${pts.map(x => String(x).replace(/^0\./, ".")).join(",")})`);
}
