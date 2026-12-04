/* Start tab, formula sheet, tab switching */
(function () {
'use strict';
const T = UI.T;
TABS.guide = function () {
  const mods = [
    ['1', 'Linear Algebra (Theory of Matrices)', 'Eigenvalues/vectors & properties; Cayley–Hamilton (verify, reduce polynomials); similarity, diagonalisable / non-diagonalisable', 'Derogatory matrices, functions of a matrix, quadratic forms', 6],
    ['2', 'Complex Integration', 'Line integral; Cauchy\'s integral theorem & formula; Taylor & Laurent series; singularities, zeros, poles, residues; residue theorem', 'Real integrals by residues', 7],
    ['3', 'Z-Transform', 'Definition & ROC; standard transforms; properties (scale, shift, ×k, ÷k, convolution); inverse by partial fractions & convolution', 'Initial / final value theorems, inverse by binomial expansion', 5],
    ['4', 'Probability Distribution & Sampling Theory', 'Poisson & normal; sampling distribution, hypothesis testing, level of significance, critical region, tails, d.f.; t-test (mean, two means); χ² (fit, independence, contingency table)', 'Large-sample tests, estimation, Yates\' correction', 6],
    ['5', 'Linear Programming', 'Types of solutions, standard & canonical form, basic/feasible solutions, slack & surplus, simplex; artificial variables, Big-M; duality, dual simplex', 'Sensitivity, two-phase, revised simplex', 6],
    ['6', 'Non-linear Programming', 'Lagrange multipliers with one and two equality constraints; Kuhn–Tucker conditions (inequality constraint)', 'Two inequality constraints; golden-section, Newton, gradient search', 6]];
  const tot = 36;
  let h = '<article class="card"><h2>Engineering Mathematics-IV — exam simulator <span class="chip mse">ITC401 · paper 41021</span></h2>' +
    '<p>Mumbai University, <b>S.E. Information Technology, Semester IV, Rev-2019 \'C\' scheme</b>. Every calculator shows full MU-style working (exact fractions where the exam expects them) and was checked against textbook / past-paper answers. Pick a module tab above, read the concept card, run a calculator, then try the past-paper questions at the bottom of each tab.</p>' +
    '<div class="outs"><div class="out hi"><span>KT exam</span><b>Sat 5 Dec 2026</b><span>2:30 PM IST · 3 hours · 80 marks</span></div><div class="out"><span>Time left</span><b id="cd">—</b><span>until the paper starts</span></div><div class="out"><span>Pattern</span><b>Q1 + any 3</b><span>Q1: 4 × 5 marks (compulsory); Q2–Q6: 6 + 6 + 8</span></div><div class="out"><span>Tables</span><b>allowed</b><span>statistical tables permitted (see 4.6)</span></div></div></article>';
  h += '<article class="card"><h2>Syllabus and module weightage</h2><div class="tblwrap"><table class="wt"><tr><th>Module</th><th>Topics (official IT syllabus)</th><th>Hours</th><th>≈ share of the paper</th><th>Self-learning</th></tr>' +
    mods.map(m => '<tr><td><b>M' + m[0] + '</b> ' + m[1] + '</td><td>' + m[2] + '</td><td>' + m[4] + '</td><td><b>' + Math.round(m[4] / tot * 100) + '%</b> (≈ ' + Math.round(m[4] / tot * 120) + ' of the 120 printed marks)</td><td class="mini">' + m[3] + '</td></tr>').join('') +
    '</table></div><p class="mini">Source: University of Mumbai S.E. IT syllabus (Rev-2019 C scheme, w.e.f. 2020-21): "weightage of each module will be proportional to the number of lecture hours". 6 questions × 20 = 120 printed marks, you answer 80. Total course: theory 80 + internal 20 + term work 25.</p></article>';
  h += '<article class="card"><h2>What MU actually asks (IT papers 2022–2025)</h2><div class="grid2"><div><ol>' +
    ['<b>Eigenvalues & eigenvectors / diagonalise</b> (−9 4 4 matrix came 3 times) — tab M1', '<b>Cayley–Hamilton</b>: verify + A⁻¹ or reduce A⁶… — M1', '<b>Eigenvalues of p(A)</b> (Q1, 5 marks) — M1', '<b>Line integral</b> along y = x, y = x², arc (Q1) — M2', '<b>Residue theorem</b> (6–8 marks, every paper) — M2', '<b>Laurent series</b> in 2–3 regions — M2', '<b>Z{2ᵏ cos(3k+2)}</b> (asked 3 times!) and convolution Z{f*g} — M3', '<b>Inverse Z-transform</b> with given ROC — M3'].map(x => '<li>' + x + '</li>').join('') + '</ol></div><div><ol start="9">' +
    ['<b>Normal distribution</b>: counts / μ and σ from percentages — M4', '<b>t-test</b>: one mean, two means, BP drug (paired) — M4', '<b>χ²</b>: 9:3:3:1, uniformity, literacy vs smoking — M4', '<b>Poisson</b>: P(X=a) = k P(X=b) — M4', '<b>Simplex / Big-M</b> (8 marks every paper) — M5', '<b>Dual simplex</b> and <b>dual</b> of an LPP — M5', '<b>All basic solutions</b> (Q1) — M5', '<b>Lagrange</b> (1 & 2 constraints) and <b>Kuhn–Tucker</b> (12x₁x₂ + 2x₁² − 7x₂² came 3 times) — M6'].map(x => '<li>' + x + '</li>').join('') + '</ol></div></div></article>';
  h += '<article class="card"><h2>KT plan: 28 Nov → 5 Dec (30–40 marks are enough to pass with internals)</h2><div class="tblwrap"><table><tr><th>Day</th><th>Focus</th><th>Do in this simulator</th></tr>' +
    [['Sat 28 Nov', 'M5 LPP (most mechanical, sure marks)', '5.1 simplex & Big-M, 5.4 basic solutions, 5.3 dual'],
     ['Sun 29 Nov', 'M1 Matrices', '1.1 eigen + diagonalise, 1.2 Cayley–Hamilton, 1.3 p(A)'],
     ['Mon 30 Nov', 'M6 NLPP', '6.1 Lagrange (1 & 2 constraints), 6.2 Kuhn–Tucker, 6.3'],
     ['Tue 1 Dec', 'M4 Statistics', '4.2 normal, 4.3 t-tests, 4.4 χ², 4.1 Poisson'],
     ['Wed 2 Dec', 'M3 Z-transform', '3.1 table + 2ᵏcos(3k+2), 3.2 inverse with ROC, 3.3 convolution'],
     ['Thu 3 Dec', 'M2 Complex integration', '2.2 residues, 2.1 line integrals, 2.3 Laurent'],
     ['Fri 4 Dec', 'Full past paper on paper, timed (3 h)', 'Check each answer with "Solve in calculator"'],
     ['Sat 5 Dec (morning)', 'Formula sheet only', 'Formula sheet tab; sleep well; reach early for 2:30 PM']].map(r => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>').join('') + '</table></div>' +
    '<div class="box tip"><b>Scoring tips:</b> attempt Q1 fully (4 short sums). In every answer write the formula first, then substitution, then box the final answer. Statistics: always write H₀, H₁, d.f., table value and the decision in words. LPP: show every table — the method carries most marks.</div></article>';
  h += '<article class="card"><h2>How the answers were checked</h2><p class="mini">Matrix, LPP and NLPP calculators use exact fraction arithmetic. Complex integrals use high-accuracy numerical integration with exact-fraction recognition; Z-transforms are checked live by summing the series. Statistical tables are computed from the exact distributions (they match printed tables). All calculators were tested against textbook / past-paper answers and an independent Python (SymPy / SciPy) check before publishing. Still, read the steps — the method is what earns marks.</p></article>';
  return h;
};
TABS.sheet = function () {
  const sec = (t, items) => '<div class="box formula"><h3>' + t + '</h3>' + items.join('<br>') + '</div>';
  let h = '<article class="card fs"><h2>Formula sheet — revise this on exam morning <button class="btn sm" onclick="window.print()">Print</button></h2><div class="cols2">';
  h += sec('M1 · Matrices', [T`\(|A - \lambda I| = 0\): \(\lambda^3 - S_1\lambda^2 + S_2\lambda - S_3 = 0\) (\(S_1\) trace, \(S_2\) Σ diagonal minors, \(S_3 = |A|\))`, T`Σλ = trace, Πλ = |A|; \(A^{-1}: 1/\lambda\); \(A^k: \lambda^k\); adj A: \(|A|/\lambda\); \(p(A): p(\lambda)\)`, T`C–H: \(A^3 - S_1A^2 + S_2A - S_3I = 0\); \(A^{-1} = \tfrac{1}{S_3}(A^2 - S_1A + S_2I)\)`, T`Eigenvectors: solve \((A - \lambda I)X = 0\); # independent = n − rank`, T`Diagonalisable ⇔ AM = GM for every λ; \(M^{-1}AM = D\)`, T`Derogatory: minimal polynomial degree &lt; n. 2×2: \(f(A) = \alpha_1A + \alpha_0I\)`]);
  h += sec('M2 · Complex integration', [T`\(z = x + iy,\ dz = dx + i\,dy\); parametrise the path`, T`C–R: \(u_x = v_y,\ u_y = -v_x\) (analytic ⇒ path-independent)`, T`Cauchy: \(\oint f\,dz = 0\) (f analytic inside C)`, T`\(\oint \dfrac{f(z)}{(z-a)^{n+1}}dz = \dfrac{2\pi i}{n!}f^{(n)}(a)\)`, T`Simple pole: Res \(= \lim (z-a)f(z) = \phi(a)/\psi'(a)\)`, T`Order m: Res \(= \tfrac{1}{(m-1)!}\lim \tfrac{d^{m-1}}{dz^{m-1}}[(z-a)^mf(z)]\)`, T`\(\oint_C f\,dz = 2\pi i\,\Sigma\,\)Res (inside)`, T`\(\tfrac{1}{1-t} = \sum t^n,\ |t|<1\); \(\tfrac{1}{z-a} = -\tfrac1a\sum(\tfrac za)^n\) (|z|&lt;|a|), \(= \tfrac1z\sum(\tfrac az)^n\) (|z|&gt;|a|)`]);
  h += sec('M3 · Z-transform', [T`\(F(z) = \sum f(k)z^{-k}\)`, T`\(a^k \leftrightarrow \tfrac{z}{z-a}\) (|z|&gt;|a|); \(-a^k\ (k\le-1) \leftrightarrow \tfrac{z}{z-a}\) (|z|&lt;|a|)`, T`\(ka^k \leftrightarrow \tfrac{az}{(z-a)^2}\); \(ka^{k-1} \leftrightarrow \tfrac{z}{(z-a)^2}\); \(k^2a^k \leftrightarrow \tfrac{az(z+a)}{(z-a)^3}\)`, T`\(c^k\cos\alpha k \leftrightarrow \tfrac{z(z-c\cos\alpha)}{z^2-2cz\cos\alpha+c^2}\); \(c^k\sin\alpha k \leftrightarrow \tfrac{cz\sin\alpha}{z^2-2cz\cos\alpha+c^2}\)`, T`\(c^k\cos(\alpha k+\beta) \leftrightarrow \tfrac{z[z\cos\beta - c\cos(\alpha-\beta)]}{z^2-2cz\cos\alpha+c^2}\)`, T`\({}^{k+n}C_n a^k \leftrightarrow \tfrac{z^{n+1}}{(z-a)^{n+1}}\); \(a^{|k|} \leftrightarrow \tfrac{az}{1-az} + \tfrac{z}{z-a}\)`, T`\(a^kf(k) \to F(z/a)\); \(kf(k) \to -zF'(z)\); \(f(k-n) \to z^{-n}F(z)\); \(f*g \to FG\)`, T`IVT \(f(0) = \lim_{z\to\infty}F\); FVT \(f(\infty) = \lim_{z\to1}(z-1)F\)`]);
  h += sec('M4 · Probability & sampling', [T`Poisson \(P(r) = e^{-m}m^r/r!\), mean = var = m`, T`Normal \(z = (x-\mu)/\sigma\); A(1) = .3413, A(1.5) = .4332, A(2) = .4772, A(1.96) = .4750`, T`t (one): \(\tfrac{\bar x - \mu}{S/\sqrt n}\), \(S^2 = \tfrac{\Sigma(x-\bar x)^2}{n-1}\), d.f. n − 1`, T`t (two): \(\tfrac{\bar x_1 - \bar x_2}{S\sqrt{1/n_1+1/n_2}}\), \(S^2 = \tfrac{\Sigma_1 + \Sigma_2}{n_1+n_2-2}\)`, T`Paired: t on differences d`, T`\(\chi^2 = \Sigma\tfrac{(O-E)^2}{E}\); fit d.f. = k − 1 − p; table d.f. = (r−1)(c−1)`, T`z 5%: 1.96 (two) / 1.645 (one); 1%: 2.58 / 2.33`, T`t 5% two-tailed: d.f. 9 → 2.262, 11 → 2.201, 14 → 2.145; one-tailed d.f. 11 → 1.796`, T`χ² 5%: 1 → 3.841, 2 → 5.991, 3 → 7.815, 4 → 9.488, 9 → 16.919`]);
  h += sec('M5 · LPP', [T`≤ +slack; ≥ −surplus +artificial; = +artificial (cost −M in max)`, T`\(Z_j = \Sigma C_Ba_{ij}\), \(\Delta_j = C_j - Z_j\); optimal (max) when all \(\Delta_j \le 0\)`, T`Enter: most +ve Δ; leave: min ratio \(X_B/a_{ij}\), \(a_{ij} > 0\)`, T`Alt. optimum: non-basic Δ = 0; unbounded: no +ve in key column; infeasible: artificial > 0 at end`, T`Dual: max ≤ ↔ min ≥, \(c \leftrightarrow b\), \(A \leftrightarrow A^T\), = ↔ unrestricted`, T`Dual simplex: leave most −ve \(X_B\); enter min \(|\Delta_j/a_{rj}|\), \(a_{rj} < 0\)`, T`Basic solutions: at most \({}^nC_m\); feasible all ≥ 0; degenerate if a basic var = 0`]);
  h += sec('M6 · NLPP', [T`\(L = f - \lambda(g - b)\); \(\partial L/\partial x_i = 0\), \(\partial L/\partial\lambda = 0\)`, T`\(H^B = \begin{bmatrix}O & P\\ P^T & Q\end{bmatrix}\); minors from order 2m+1 to m+n`, T`n=2,m=1: Δ₃ &gt; 0 max, &lt; 0 min. n=3,m=1: (Δ₃,Δ₄) = (+,−) max, (−,−) min. n=3,m=2: Δ₅ &lt; 0 max, &gt; 0 min`, T`K–T (max, h ≤ 0): \(f_{x_i} - \lambda h_{x_i} = 0\), \(\lambda h = 0\), \(h \le 0\), \(\lambda \ge 0\)`, T`Unconstrained: ∇f = 0; Hessian minors all + → min; −,+,− → max`]);
  h += '</div></article>';
  return h;
};

/* mount */
function mount() {
  if (window.CHEAT && CHEAT.render) TABS.cheat = () => CHEAT.render();
  ['guide', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'cheat', 'sheet'].forEach(k => {
    const el = document.getElementById('tab-' + k);
    try { let html = TABS[k](); if (window.PYQ && PYQ.inject) { if (PYQ.mods[k]) html = PYQ.inject(k, html); else if (k === 'guide') { const j = html.indexOf('</article>'); html = j < 0 ? PYQ.overview() + html : html.slice(0, j + 10) + PYQ.overview() + html.slice(j + 10); } } if (k === 'guide' && window.CHEAT && CHEAT.guideCard) { html = CHEAT.guideCard() + html; } el.innerHTML = html; UI.bind(el); if (k === 'cheat') CHEAT.bind(el); } catch (e) { console.error(e); el.innerHTML = '<div class="err">Could not build this tab: ' + UI.esc(e.message) + '</div>'; }
  });
  const show = id => {
    if (!document.getElementById('tab-' + id)) id = 'guide';
    document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.id === 'tab-' + id));
    const hash = location.hash.replace('#', '');
    document.querySelectorAll('.tab-btn').forEach(b => {
      const vizOn = id === 'cheat' && hash === 'fy-visuals';
      b.classList.toggle('active', b.dataset.scroll ? vizOn : (b.dataset.tab === id && !vizOn));
    });
    const el = document.getElementById('tab-' + id); if (!el.dataset.math) { UI.math(el); el.dataset.math = 1; }
  };
  document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => {
    const dest = b.dataset.scroll || b.dataset.tab;
    history.replaceState(null, '', '#' + dest);
    show(b.dataset.tab);
    if (b.dataset.scroll) {
      const c = document.getElementById(b.dataset.scroll);
      if (c) setTimeout(() => c.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    } else window.scrollTo(0, 0);
  }));
  const hsh = location.hash.replace('#', '');
  // hash may be a tab id or a card id inside a tab
  let tab = hsh && document.getElementById('tab-' + hsh) ? hsh : 'guide';
  if (hsh && !document.getElementById('tab-' + hsh)) { const c = document.getElementById(hsh); if (c) { const t = c.closest('.tab'); if (t) tab = t.id.replace('tab-', ''); } }
  show(tab);
  if (hsh && tab !== hsh) setTimeout(() => { const c = document.getElementById(hsh); if (c) c.scrollIntoView(); }, 300);
  // subnav links inside other tabs
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href').slice(1); const c = document.getElementById(id); if (!c) return; const t = c.closest('.tab'); if (t && !t.classList.contains('active')) show(t.id.replace('tab-', '')); });
  // countdown
  const target = Date.parse('2026-12-05T14:30:00+05:30');
  const cd = () => { const el = document.getElementById('cd'); if (!el) return; const ms = target - Date.now(); if (ms <= 0) { el.textContent = 'All the best!'; return; } const d = Math.floor(ms / 864e5), hr = Math.floor(ms % 864e5 / 36e5), mi = Math.floor(ms % 36e5 / 6e4); el.textContent = d + 'd ' + hr + 'h ' + mi + 'm'; };
  cd(); setInterval(cd, 30000);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
