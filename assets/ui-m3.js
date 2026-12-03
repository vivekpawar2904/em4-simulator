/* Module 3 — Z-transform */
(function () {
'use strict';
const T = UI.T, E = EM4;
const parsePoles = s => s.split(/[,;]+/).map(x => x.trim()).filter(Boolean).map(x => { const m = x.match(/^(.*?)(?:\^(\d))?$/); return { r: m[1].trim(), m: m[2] ? parseInt(m[2], 10) : 1 }; });
TABS.m3 = function () {
  let h = UI.subnav([['c30', '3.0 Concepts'], ['m3-fwd', '3.1 Standard Z-transforms'], ['m3-inv', '3.2 Inverse (partial fractions + ROC)'], ['m3-conv', '3.3 Convolution'], ['M3prac', 'Practice']]);
  h += UI.concept('3.0', 'Z-transform in plain words <span class="chip lec">Module 3 · 5 hrs · CO3</span>', T`
<div class="grid2"><div>
<div class="box feyn"><b>Big idea.</b> A sequence \(f(k)\) (like ball-by-ball runs) is packed into one function: \(Z\{f(k)\} = F(z) = \sum_{k=-\infty}^{\infty} f(k)z^{-k}\). The <b>ROC</b> (region of convergence) is where that series converges — always a ring \(r_1 < |z| < r_2\). Causal (k ≥ 0) → outside a circle; anti-causal (k &lt; 0) → inside a circle.</div>
<div class="box formula"><b>Standard results (k ≥ 0 unless stated):</b><br>
\(Z\{a^k\} = \dfrac{z}{z-a},\ |z|>|a|\);&nbsp; anti-causal: \(Z\{-a^k,\ k \le -1\} = \dfrac{z}{z-a},\ |z|<|a|\)<br>
\(Z\{ka^k\} = \dfrac{az}{(z-a)^2}\), \(Z\{k^2a^k\} = \dfrac{az(z+a)}{(z-a)^3}\)<br>
\(Z\{a^{|k|}\} = \dfrac{az}{1-az} + \dfrac{z}{z-a},\ |a|<|z|<\tfrac{1}{|a|}\)<br>
\(Z\{{}^{k+n}C_n\,a^k\} = \dfrac{z^{n+1}}{(z-a)^{n+1}}\)<br>
\(Z\{c^k\cos\alpha k\} = \dfrac{z(z - c\cos\alpha)}{z^2 - 2cz\cos\alpha + c^2}\), \(Z\{c^k\sin\alpha k\} = \dfrac{cz\sin\alpha}{z^2 - 2cz\cos\alpha + c^2}\)<br>
\(Z\{c^k\cosh\alpha k\} = \dfrac{z(z - c\cosh\alpha)}{z^2 - 2cz\cosh\alpha + c^2}\), \(Z\{c^k\sinh\alpha k\} = \dfrac{cz\sinh\alpha}{z^2 - 2cz\cosh\alpha + c^2}\)</div>
</div><div>
<div class="box formula"><b>Properties:</b> linearity; change of scale \(Z\{a^kf(k)\} = F(z/a)\); shifting \(Z\{f(k-n)\} = z^{-n}F(z)\) (causal), \(Z\{f(k+n)\} = z^n[F(z) - \sum_{r=0}^{n-1}f(r)z^{-r}]\); multiplication by k: \(Z\{kf(k)\} = -z\dfrac{d}{dz}F(z)\); division by k: \(Z\{f(k)/k\} = -\int_\infty^{z} \dfrac{F(z)}{z}\,dz\); convolution \(Z\{f*g\} = F(z)G(z)\) with \(f*g = \sum_{m} f(m)g(k-m)\).</div>
<div class="box formula"><b>Inverse:</b> (1) partial fractions of \(F(z)/z\), multiply back by z, then use \(\dfrac{z}{z-a} \to a^k\) (if \(|z|>|a|\)) or \(-a^k,\ k\le-1\) (if \(|z|<|a|\)). (2) Convolution: split F into a product of two known transforms. Self-learning: initial value \(f(0) = \lim_{z\to\infty}F(z)\), final value \(\lim_{k\to\infty} f(k) = \lim_{z\to1}(z-1)F(z)\), binomial expansion.</div>
<div class="box tip"><b>ROC rule of thumb:</b> draw circles at every |pole|. Poles <b>inside</b> the ROC ring's inner circle → causal terms; poles <b>outside</b> the outer circle → anti-causal terms.</div>
</div></div>`);
  h += UI.calc({
    id: 'm3-fwd', num: '3.1', title: 'Z-transform of standard sequences', chip: 'very frequent',
    intro: 'Parameters accept expressions like <code>pi/3</code>, <code>1/2</code>.',
    fields: UI.field('Sequence f(k)', 'kind', 'ccos', { type: 'select', options: [['ccos', 'c^k cos(αk + β)'], ['csin', 'c^k sin(αk + β)'], ['ak', 'a^k'], ['kna', 'k^n a^k (n = 1, 2, 3)'], ['aabs', 'a^|k| (two-sided)'], ['binom', '(k+n)Cn · a^k'], ['csinh', 'c^k sinh αk'], ['ccosh', 'c^k cosh αk'], ['ainv', 'a^(−k), k ≥ 0'], ['aneg', 'a^k for k < 0 only'], ['two', 'a^k (k ≥ 0), b^k (k < 0)']] }) +
      UI.field('c', 'c', '2', { show: 'kind=ccos|csin|csinh|ccosh' }) + UI.field('α', 'alpha', '3', { show: 'kind=ccos|csin|csinh|ccosh' }) + UI.field('β', 'beta', '2', { show: 'kind=ccos|csin' }) + UI.field('a', 'a', '2', { show: 'kind=ak|kna|aabs|binom|ainv|aneg|two' }) + UI.field('b', 'b', '3', { show: 'kind=two' }) + UI.field('n', 'n', '1', { show: 'kind=kna|binom' }),
    onChange: (f, form) => UI.showIf(form),
    examples: [{ label: '2^k cos(3k+2)', v: { kind: 'ccos', c: '2', alpha: '3', beta: '2' } }, { label: '(1/2)^|k|', v: { kind: 'aabs', a: '1/2' } }, { label: 'k² 3^k', v: { kind: 'kna', a: '3', n: '2' } }, { label: 'sin(πk/3 + π/4)', v: { kind: 'csin', c: '1', alpha: 'pi/3', beta: 'pi/4' } }, { label: 'a^k, k<0 (a = 2)', v: { kind: 'aneg', a: '2' } }, { label: 'two-sided (a=2, b=3)', v: { kind: 'two', a: '2', b: '3' } }],
    solve(f) {
      const k = f.kind.value, P = { c: UI.num(f.c.value), alpha: UI.num(f.alpha.value), beta: UI.num(f.beta.value), a: UI.num(f.a.value), b: f.kind.value === 'two' ? UI.num(f.b.value) : 0, n: parseInt(f.n.value, 10) };
      const r = E.m3.forward(k, P);
      return { answer: '\\(F(z) = ' + r.tex + '\\), ROC \\(' + r.roc + '\\)', steps: r.steps };
    }
  });
  h += UI.calc({
    id: 'm3-inv', num: '3.2', title: 'Inverse Z-transform by partial fractions (with ROC)', chip: '6 marks every year',
    intro: 'F(z) = N(z) / (K · ∏(z − pᵢ)). Numerator coefficients from the highest power of z (e.g. z² → <code>1 0 0</code>, 3z² − 4z → <code>3 -4 0</code>). Poles: real numbers, comma separated; a repeated pole as <code>2^2</code>.',
    fields: UI.field('Numerator coefficients', 'num', '1 0') + UI.field('Poles', 'poles', '3, -2') + UI.field('K (constant in denominator)', 'K', '1') + UI.field('ROC', 'roc', '1', { type: 'select', options: [['0', '|z| < 2'], ['1', '2 < |z| < 3'], ['2', '|z| > 3']] }),
    onChange(f, form, ev) {
      try { const opts = E.m3.rocOptions(parsePoles(f.poles.value)); const sel = f.roc, cur = sel.value; sel.innerHTML = opts.map((o, i) => '<option value="' + i + '">' + o + '</option>').join(''); sel.value = cur < opts.length ? cur : opts.length - 1; } catch (e) { }
    },
    examples: [{ label: 'z/((z−3)(z+2)), 2<|z|<3', v: { num: '1 0', poles: '3, -2', K: '1', roc: '1' } }, { label: 'z/((z−1)(z−2)²), |z|>2', v: { num: '1 0', poles: '1, 2^2', K: '1', roc: '2' } }, { label: '1/((z−1/2)(z−1/3)), |z|>1/2', v: { num: '1', poles: '1/2, 1/3', K: '1', roc: '2' } }, { label: 'z²/((z−2)(z−3)), |z|<2', v: { num: '1 0 0', poles: '2, 3', K: '1', roc: '0' } }],
    solve(f) {
      const r = E.m3.inverse(f.num.value.trim().split(/[\s,]+/), parsePoles(f.poles.value), f.K.value || '1', parseInt(f.roc.value, 10));
      const tbl = '<div class="tblwrap"><table><tr><th>k</th>' + r.first.map(([k]) => '<td>' + k + '</td>').join('') + '</tr><tr><th>f(k)</th>' + r.first.map(([, v]) => '<td>' + E.fmt(v, 4) + '</td>').join('') + '</tr></table></div>';
      return { answer: r.steps[r.steps.length - 2].replace(/^\\\[/, '\\(').replace(/\\\]$/, '\\)'), steps: r.steps, extra: '<b>First few values:</b>' + tbl };
    }
  });
  h += UI.calc({
    id: 'm3-conv', num: '3.3', title: 'Convolution: Z{aᵏ * bᵏ} and Z⁻¹[z² / ((z − a)(z − b))]', chip: 'frequent',
    intro: 'Tip: \\(\\cos\\pi k = (-1)^k\\), so g(k) = cos πk means b = −1.',
    fields: UI.field('a  (f(k) = aᵏ)', 'a', '4') + UI.field('b  (g(k) = bᵏ)', 'b', '5'),
    examples: [{ label: '4ᵏ * 5ᵏ (May 2023)', v: { a: '4', b: '5' } }, { label: '(1/2)ᵏ * cos πk', v: { a: '1/2', b: '-1' } }, { label: 'equal: 3ᵏ * 3ᵏ', v: { a: '3', b: '3' } }],
    solve(f) { const r = E.m3.convolution(f.a.value, f.b.value); return { answer: '\\(f(k)*g(k) = ' + r.tex + '\\)', steps: r.steps }; }
  });
  h += UI.practice('M3', [
    { q: T`Find \(Z\{2^k\cos(3k + 2)\},\ k \ge 0\).`, src: 'May 2022, Dec 2022, May 2024', a: T`\(\dfrac{z[z\cos 2 - 2\cos 1]}{z^2 - 4z\cos 3 + 4}\) ≈ \(\dfrac{z(-0.4161z - 1.0806)}{z^2 + 3.96z + 4}\), \(|z| > 2\). (Use \(\cos(\alpha - \beta) = \cos(3-2) = \cos 1\).)`, load: { id: 'm3-fwd', v: { kind: 'ccos', c: '2', alpha: '3', beta: '2' } } },
    { q: T`Find \(Z\{f(k)*g(k)\}\) for \(f(k) = 4^kU(k),\ g(k) = 5^kU(k)\).`, src: 'May 2023 Q2b', a: T`\(\dfrac{z}{z-4}\cdot\dfrac{z}{z-5} = \dfrac{z^2}{(z-4)(z-5)},\ |z|>5\); in k-space \(f*g = 5^{k+1} - 4^{k+1}\).`, load: { id: 'm3-conv', v: { a: '4', b: '5' } } },
    { q: T`Find the inverse Z-transform of \(F(z) = \dfrac{z}{(z-3)(z-2)}\) for ROC \(2 < |z| < 3\).`, src: 'May 2025 Q6a type', a: T`\(\dfrac{F}{z} = \dfrac{1}{z-3} - \dfrac{1}{z-2}\). Pole 2 is inside the ROC's inner circle → causal \(-2^k,\ k\ge0\); pole 3 outside → anti-causal \(-3^k,\ k \le -1\). So \(f(k) = -2^k\ (k \ge 0)\), \(f(k) = -3^k\ (k \le -1)\).`, load: { id: 'm3-inv', v: { num: '1 0', poles: '3, 2', K: '1', roc: '1' } } },
    { q: T`Find \(Z^{-1}\left[\dfrac{z}{(z-1)(z-2)^2}\right]\), \(|z| > 2\).`, src: 'repeated pole', a: T`\(\dfrac{F}{z} = \dfrac{1}{z-1} - \dfrac{1}{z-2} + \dfrac{1}{(z-2)^2}\) → \(f(k) = 1 - 2^k + k\,2^{k-1},\ k \ge 0\) (values 0, 0, 1, 5, 17, …).`, load: { id: 'm3-inv', v: { num: '1 0', poles: '1, 2^2', K: '1', roc: '2' } } },
    { q: T`Find \(Z\{a^{|k|}\}\) and its ROC.`, src: 'syllabus 3.1', a: T`\(\dfrac{az}{1-az} + \dfrac{z}{z-a}\), ROC \(|a| < |z| < 1/|a|\) (needs \(|a| < 1\)).`, load: { id: 'm3-fwd', v: { kind: 'aabs', a: '1/2' } } }
  ]);
  return h;
};
})();
