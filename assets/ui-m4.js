/* Module 4 — Probability distributions & sampling theory */
(function () {
'use strict';
const T = UI.T, E = EM4, m4 = EM4.m4, f4 = x => E.fmt(x, 4);
const tailOpts = [['two', 'two-tailed (≠)'], ['right', 'right-tailed (>)'], ['left', 'left-tailed (<)']];
const alphaOpts = [['0.05', '5%'], ['0.01', '1%'], ['0.1', '10%']];
TABS.m4 = function () {
  let h = UI.subnav([['c40', '4.0 Concepts'], ['m4-poi', '4.1 Poisson'], ['m4-nor', '4.2 Normal'], ['m4-t', '4.3 t-test'], ['m4-chi', '4.4 Chi-square'], ['m4-z', '4.5 Large-sample z'], ['m4-tab', 'Tables'], ['M4prac', 'Practice']]);
  h += UI.concept('4.0', 'Probability & sampling in plain words <span class="chip lec">Module 4 · 6 hrs · CO4</span>', T`
<div class="grid2"><div>
<div class="box formula"><b>Poisson</b> (rare events — e.g. sixes hit by a tail-ender per match): \(P(X = r) = \dfrac{e^{-m}m^r}{r!}\), mean = variance = m, \(E(X^2) = m + m^2\). Recursion: \(P(r+1) = \dfrac{m}{r+1}P(r)\). Fitting: m = \(\bar x\), expected = \(N\,P(r)\).</div>
<div class="box formula"><b>Normal</b> \(N(\mu, \sigma^2)\): bell-shaped, symmetric, mean = median = mode. Standardise: \(z = \dfrac{x - \mu}{\sigma}\). Area 0 to z from the table; total area 1, each half 0.5. Same side of 0 → subtract areas; opposite sides → add.</div>
<div class="box feyn"><b>Testing a hypothesis = a court case.</b> \(H_0\) (no difference) is innocent until proven guilty. Compute a test statistic; if it falls in the <b>critical region</b> (beyond the table value at the level of significance α, e.g. 5%), reject \(H_0\). One-tailed when the claim has a direction (increases / more than), two-tailed when it just says "differs". <b>Degrees of freedom</b> = number of values free to vary.</div>
</div><div>
<div class="box formula"><b>t-test (small samples, n &lt; 30):</b><br>one mean: \(t = \dfrac{\bar x - \mu}{S/\sqrt n}\), \(S^2 = \dfrac{\sum(x-\bar x)^2}{n-1}\), d.f. = n − 1 (if s with divisor n is given: \(t = \dfrac{\bar x - \mu}{s/\sqrt{n-1}}\))<br>two means: \(t = \dfrac{\bar x_1 - \bar x_2}{S\sqrt{1/n_1 + 1/n_2}}\), \(S^2 = \dfrac{\sum(x_1-\bar x_1)^2 + \sum(x_2-\bar x_2)^2}{n_1 + n_2 - 2}\), d.f. = \(n_1 + n_2 - 2\)<br>paired (before/after): work on differences d.</div>
<div class="box formula"><b>Chi-square:</b> \(\chi^2 = \sum\dfrac{(O - E)^2}{E}\). Goodness of fit: d.f. = k − 1 − (parameters estimated). Independence (contingency table): \(E = \dfrac{\text{row total}\times\text{col total}}{N}\), d.f. = (r − 1)(c − 1); Yates' correction for 2×2: use \((|O - E| - 0.5)^2\).</div>
<div class="box formula"><b>Large samples (self-learning):</b> \(z = \dfrac{\bar x - \mu}{\sigma/\sqrt n}\); critical z: 1.96 (5%, two-tailed), 1.645 (5%, one-tailed), 2.58 (1%, two), 2.33 (1%, one).</div>
<div class="box tip"><b>Memory hook "H-S-C-D":</b> write <b>H</b>ypotheses, <b>S</b>tatistic, <b>C</b>ritical value (with d.f.), <b>D</b>ecision in words. Each line earns marks.</div>
</div></div>`);
  h += UI.calc({
    id: 'm4-poi', num: '4.1', title: 'Poisson: probabilities, find m from a condition, fit to data', chip: 'Q1 favourite',
    fields: UI.field('Task', 'task', 'solve', { type: 'select', options: [['solve', 'find m from P(X=a) = k·P(X=b)'], ['prob', 'probability for given m'], ['fit', 'fit a Poisson distribution']] }) +
      UI.field('a', 'a', '1', { show: 'task=solve' }) + UI.field('k', 'k', '2', { show: 'task=solve' }) + UI.field('b', 'b', '2', { show: 'task=solve' }) +
      UI.field('mean m', 'm', '2', { show: 'task=prob' }) + UI.field('r', 'r', '3', { show: 'task=prob' }) + UI.field('which', 'kind', 'eq', { type: 'select', options: [['eq', 'P(X = r)'], ['le', 'P(X ≤ r)'], ['ge', 'P(X ≥ r)']], show: 'task=prob' }) +
      UI.field('x values', 'xs', '0 1 2 3 4', { show: 'task=fit' }) + UI.field('frequencies f', 'fs', '122 60 15 2 1', { show: 'task=fit' }),
    onChange: (f, form) => UI.showIf(form),
    examples: [{ label: 'P(X=1)=2P(X=2) (Dec 2024)', v: { task: 'solve', a: '1', k: '2', b: '2' } }, { label: 'P(X=0)=6P(X=3) (May 2022)', v: { task: 'solve', a: '0', k: '6', b: '3' } }, { label: 'fit 122 60 15 2 1', v: { task: 'fit', xs: '0 1 2 3 4', fs: '122 60 15 2 1' } }],
    solve(f) {
      const t = f.task.value;
      if (t === 'solve') { const r = m4.poissonSolve(parseInt(f.a.value, 10), UI.num(f.k.value), parseInt(f.b.value, 10)); return { answer: 'm = ' + f4(r.m) + ' → mean = variance = ' + f4(r.m), steps: r.steps }; }
      if (t === 'prob') { const r = m4.poisson(UI.num(f.m.value), parseInt(f.r.value, 10), f.kind.value); return { answer: 'Probability = ' + f4(r.p), steps: r.steps }; }
      const xs = UI.nums(f.xs.value), fs = UI.nums(f.fs.value); if (xs.length !== fs.length) throw new Error('x and f lists must have the same length');
      const r = m4.poissonFit(xs, fs);
      const tbl = '<div class="tblwrap"><table><tr><th>x</th>' + xs.map(x => '<td>' + x + '</td>').join('') + '</tr><tr><th>Observed f</th>' + fs.map(x => '<td>' + x + '</td>').join('') + '</tr><tr><th>Expected N·P(x)</th>' + r.exp.map(x => '<td>' + f4(x) + ' ≈ ' + Math.round(x) + '</td>').join('') + '</tr></table></div>';
      return { answer: 'm = ' + f4(r.m) + '; expected frequencies ' + r.exp.map(x => Math.round(x)).join(', '), steps: r.steps, extra: tbl };
    }
  });
  h += UI.calc({
    id: 'm4-nor', num: '4.2', title: 'Normal distribution: probabilities, expected numbers, find μ and σ', chip: '6 marks every year',
    fields: UI.field('Task', 'task', 'prob', { type: 'select', options: [['prob', 'probability / expected number'], ['inv', 'find μ, σ from two percentages'], ['cut', 'find the cut-off value (top / bottom group)']] }) +
      UI.field('mean μ', 'mu', '68', { show: 'task=prob|cut' }) + UI.field('s.d. σ', 'sd', '4', { show: 'task=prob|cut' }) + UI.field('N (optional)', 'N', '500', { show: 'task=prob|cut' }) +
      UI.field('Group', 'side', 'top', { type: 'select', options: [['top', 'top group (above the cut-off)'], ['bottom', 'bottom group (below the cut-off)']], show: 'task=cut' }) + UI.field('Size of group (a count if N is given, else %)', 'gs', '500', { show: 'task=cut' }) +
      UI.field('Event', 'type', 'gt', { type: 'select', options: [['gt', 'X > a'], ['lt', 'X < a'], ['between', 'a < X < b']], show: 'task=prob' }) + UI.field('a', 'a', '72', { show: 'task=prob' }) + UI.field('b', 'b', '', { show: 'task=prob' }) +
      UI.field('value A', 'A', '35', { show: 'task=inv' }) + UI.field('% below A', 'pA', '30', { show: 'task=inv' }) + UI.field('value B', 'B', '60', { show: 'task=inv' }) + UI.field('% above B', 'pB', '10', { show: 'task=inv' }),
    onChange: (f, form) => UI.showIf(form),
    examples: [{ label: 'heights >72 (N=500)', v: { task: 'prob', mu: '68', sd: '4', N: '500', type: 'gt', a: '72' } }, { label: 'heights 65–71', v: { task: 'prob', mu: '68', sd: '4', N: '500', type: 'between', a: '65', b: '71' } }, { label: '30% < 35, 10% > 60 (May 2024)', v: { task: 'inv', A: '35', pA: '30', B: '60', pB: '10' } }, { label: 'richest 500 of 10,000 (May 2023)', v: { task: 'cut', mu: '520', sd: '60', N: '10000', side: 'top', gs: '500' } }],
    solve(f) {
      if (f.task.value === 'cut') {
        const mu = UI.num(f.mu.value), sd = UI.num(f.sd.value), N = f.N.value.trim() ? UI.num(f.N.value) : 0, g = UI.num(f.gs.value), p = N ? g / N : g / 100, top = f.side.value === 'top';
        if (!(p > 0 && p < 1)) throw new Error('the group must be between 0 and 100% of the total');
        const z = m4.invPhi(top ? 1 - p : p), x = mu + z * sd;
        return { answer: 'Cut-off value x ≈ ' + f4(x), steps: [
          'Proportion in the ' + (top ? 'top' : 'bottom') + ' group: \\(p = ' + (N ? f4(g) + '/' + f4(N) + ' = ' : '') + f4(p) + '\\).',
          'We need \\(P(X ' + (top ? '>' : '<') + ' x) = ' + f4(p) + '\\), i.e. ' + (top ? 'area between 0 and z is \\(0.5 - ' + f4(p) + ' = ' + f4(0.5 - p) + '\\)' : 'area between z and 0 is \\(0.5 - ' + f4(p) + ' = ' + f4(0.5 - p) + '\\) on the left') + '. From the normal table \\(z = ' + f4(z) + '\\).',
          '\\(z = \\dfrac{x - \\mu}{\\sigma}\\Rightarrow x = \\mu + z\\sigma = ' + f4(mu) + (z < 0 ? ' - ' : ' + ') + f4(Math.abs(z)) + '\\times ' + f4(sd) + ' = ' + f4(x) + '\\).',
          top ? 'So the lowest value in the top group is about ' + f4(x) + '.' : 'So the highest value in the bottom group is about ' + f4(x) + '.'] };
      }
      if (f.task.value === 'inv') { const r = m4.normalFromPercent(UI.num(f.A.value), UI.num(f.pA.value) / 100, UI.num(f.B.value), UI.num(f.pB.value) / 100); return { answer: 'μ = ' + f4(r.mu) + ', σ = ' + f4(r.sd), steps: r.steps }; }
      const N = f.N.value.trim() ? UI.num(f.N.value) : 0;
      const r = m4.normal(UI.num(f.mu.value), UI.num(f.sd.value), N, f.type.value, UI.num(f.a.value), f.type.value === 'between' ? UI.num(f.b.value) : 0);
      return { answer: 'P = ' + f4(r.p) + (N ? ' → expected number ≈ ' + Math.round(r.count) + ' (' + f4(r.count) + ')' : ''), steps: r.steps };
    }
  });
  h += UI.calc({
    id: 'm4-t', num: '4.3', title: 'Student\'s t-test: one mean, two means, paired', chip: '5–6 marks every year',
    intro: 'Data lists: separate numbers by spaces or commas.',
    fields: UI.field('Test', 'mode', 'one', { type: 'select', options: [['one', 'one sample (data)'], ['oneS', 'one sample (summary)'], ['two', 'two samples (data)'], ['twoS', 'two samples (summary)'], ['paired', 'paired / changes (data)']] }) +
      UI.field('Data (sample 1 / changes)', 'd1', '578 572 570 568 572 570 570 572 596 584', { wide: true, show: 'mode=one|two|paired' }) + UI.field('Data (sample 2)', 'd2', '', { wide: true, show: 'mode=two' }) +
      UI.field('n₁', 'n1', '10', { show: 'mode=oneS|twoS' }) + UI.field('mean₁', 'x1', '', { show: 'mode=oneS|twoS' }) + UI.field('s.d.₁ or Σ(x−x̄)²₁', 's1', '', { show: 'mode=oneS|twoS' }) +
      UI.field('n₂', 'n2', '', { show: 'mode=twoS' }) + UI.field('mean₂', 'x2', '', { show: 'mode=twoS' }) + UI.field('s.d.₂ or Σ(x−x̄)²₂', 's2', '', { show: 'mode=twoS' }) +
      UI.field('The spread figure given is', 'div', 'n', { type: 'select', options: [['n', 's (divisor n)'], ['n-1', 'S (divisor n − 1)'], ['ss', 'sum of squares Σ(x−x̄)²']], show: 'mode=oneS|twoS' }) +
      UI.field('μ₀ (claimed mean)', 'mu', '577', { show: 'mode=one|oneS' }) + UI.field('Tail', 'tail', 'two', { type: 'select', options: tailOpts }) + UI.field('Level α', 'alpha', '0.05', { type: 'select', options: alphaOpts }),
    onChange: (f, form) => UI.showIf(form),
    examples: [{ label: 'wire strength = 577? (May 2023)', v: { mode: 'one', d1: '578 572 570 568 572 570 570 572 596 584', mu: '577', tail: 'two', alpha: '0.05' } },
      { label: 'BP drug (Dec 2022/24)', v: { mode: 'paired', d1: '5 2 8 -1 3 0 6 -2 1 5 0 4', tail: 'right', alpha: '0.05' } },
      { label: 'sailors vs soldiers (May 2022)', v: { mode: 'two', d1: '63 65 68 69 71 72', d2: '61 62 65 66 69 69 70 71 72 73', tail: 'two', alpha: '0.05' } },
      { label: 'n 9 & 7, SS given (May 2024)', v: { mode: 'twoS', n1: '9', x1: '196.42', s1: '26.94', n2: '7', x2: '198.82', s2: '18.73', div: 'ss', tail: 'two', alpha: '0.05' } }],
    solve(f) {
      const mode = f.mode.value, al = parseFloat(f.alpha.value), tail = f.tail.value; let r;
      const sumIn = (n, x, s) => { const N = UI.num(n), v = UI.num(s); return f.div.value === 'ss' ? { n: N, mean: UI.num(x), sd: Math.sqrt(v / (N - 1)), sdDiv: 'n-1' } : { n: N, mean: UI.num(x), sd: v, sdDiv: f.div.value }; };
      if (mode === 'one') r = m4.t1({ data: UI.nums(f.d1.value) }, UI.num(f.mu.value), al, tail);
      else if (mode === 'oneS') r = m4.t1(sumIn(f.n1.value, f.x1.value, f.s1.value), UI.num(f.mu.value), al, tail);
      else if (mode === 'two') r = m4.t2({ data: UI.nums(f.d1.value) }, { data: UI.nums(f.d2.value) }, al, tail);
      else if (mode === 'twoS') r = m4.t2(sumIn(f.n1.value, f.x1.value, f.s1.value), sumIn(f.n2.value, f.x2.value, f.s2.value), al, tail);
      else r = m4.tPaired(UI.nums(f.d1.value), al, tail);
      return { answer: 't = ' + f4(r.t) + ', table t = ' + E.fmt(r.crit, 3) + ' (d.f. ' + r.df + ') → <b>' + (r.reject ? 'reject H₀' : 'accept H₀') + '</b>', steps: r.steps };
    }
  });
  h += UI.calc({
    id: 'm4-chi', num: '4.4', title: 'Chi-square: goodness of fit and independence of attributes', chip: '6 marks every year',
    fields: UI.field('Test', 'mode', 'gof', { type: 'select', options: [['gof', 'goodness of fit'], ['ind', 'independence (contingency table)']] }) +
      UI.field('Observed O', 'obs', '882 313 287 118', { wide: true, show: 'mode=gof' }) + UI.field('Expected from', 'emode', 'ratio', { type: 'select', options: [['uniform', 'uniform (all equal)'], ['ratio', 'a ratio'], ['given', 'given expected values']], show: 'mode=gof' }) +
      UI.field('Ratio / expected values', 'ev', '9 3 3 1', { show: 'mode=gof' }) + UI.field('Parameters estimated from data', 'par', '0', { show: 'mode=gof', hint: 'Poisson fit → 1, normal fit → 2' }) +
      UI.field('Table (one row per line)', 'tab', '83 57\n45 68', { type: 'textarea', wide: true, show: 'mode=ind' }) + UI.field('Yates\' correction (2×2)', 'yates', 'no', { type: 'select', options: [['no', 'no'], ['yes', 'yes']], show: 'mode=ind' }) +
      UI.field('Level α', 'alpha', '0.05', { type: 'select', options: alphaOpts }),
    onChange: (f, form) => UI.showIf(form),
    examples: [{ label: 'beans 9:3:3:1 (May 2023)', v: { mode: 'gof', obs: '882 313 287 118', emode: 'ratio', ev: '9 3 3 1', par: '0' } }, { label: 'accidents uniform (May 2024)', v: { mode: 'gof', obs: '20 17 12 6 7 15 8 5 16 14', emode: 'uniform', par: '0' } }, { label: 'literacy vs smoking (Dec 2022)', v: { mode: 'ind', tab: '83 57\n45 68', yates: 'no' } }],
    solve(f) {
      const al = parseFloat(f.alpha.value); let r;
      if (f.mode.value === 'gof') { const o = UI.nums(f.obs.value), em = f.emode.value; r = m4.chiGOF(o, em === 'given' ? UI.nums(f.ev.value) : null, em === 'ratio' ? UI.nums(f.ev.value) : null, al, parseInt(f.par.value, 10) || 0); }
      else { const Tb = f.tab.value.trim().split(/\n/).map(UI.nums); if (Tb.some(r => r.length !== Tb[0].length)) throw new Error('every row needs the same number of entries'); r = m4.chiIndep(Tb, al, f.yates.value === 'yes'); }
      return { answer: '\\(\\chi^2 = ' + f4(r.chi) + '\\), table value ' + E.fmt(r.crit, 3) + ' (d.f. ' + r.df + ') → <b>' + (r.reject ? 'reject H₀' : 'accept H₀') + '</b>', steps: r.steps };
    }
  });
  h += UI.calc({
    id: 'm4-z', num: '4.5', title: 'Large-sample z-test (one mean / two means)', chip: 'self-learning', chipClass: 'demo',
    fields: UI.field('Test', 'mode', 'one', { type: 'select', options: [['one', 'one mean'], ['two', 'two means']] }) + UI.field('n₁', 'n1', '64') + UI.field('mean₁', 'x1', '52') + UI.field('σ₁', 's1', '6') + UI.field('μ₀', 'mu', '50', { show: 'mode=one' }) +
      UI.field('n₂', 'n2', '', { show: 'mode=two' }) + UI.field('mean₂', 'x2', '', { show: 'mode=two' }) + UI.field('σ₂', 's2', '', { show: 'mode=two' }) + UI.field('Tail', 'tail', 'two', { type: 'select', options: tailOpts }) + UI.field('Level α', 'alpha', '0.05', { type: 'select', options: alphaOpts }),
    onChange: (f, form) => UI.showIf(form),
    solve(f) {
      const al = parseFloat(f.alpha.value); const r = f.mode.value === 'one' ? m4.z1(UI.num(f.n1.value), UI.num(f.x1.value), UI.num(f.s1.value), UI.num(f.mu.value), al, f.tail.value) : m4.z2(UI.num(f.n1.value), UI.num(f.x1.value), UI.num(f.s1.value), UI.num(f.n2.value), UI.num(f.x2.value), UI.num(f.s2.value), al, f.tail.value);
      return { answer: 'z = ' + f4(r.z) + ', critical ' + E.fmt(r.crit, 3) + ' → <b>' + (r.reject ? 'reject H₀' : 'accept H₀') + '</b>', steps: r.steps };
    }
  });
  // tables
  const tdf = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 25, 30];
  let tab = '<div class="grid2"><div class="tblwrap"><table><tr><th>d.f.</th><th>t 5% (two)</th><th>t 5% (one)</th><th>t 1% (two)</th><th>χ² 5%</th><th>χ² 1%</th></tr>' + tdf.map(v => '<tr><td>' + v + '</td><td>' + E.fmt(m4.tCrit(0.05, v, 2), 3) + '</td><td>' + E.fmt(m4.tCrit(0.05, v, 1), 3) + '</td><td>' + E.fmt(m4.tCrit(0.01, v, 2), 3) + '</td><td>' + E.fmt(m4.chiCrit(0.05, v), 3) + '</td><td>' + E.fmt(m4.chiCrit(0.01, v), 3) + '</td></tr>').join('') + '</table></div>';
  tab += '<div class="tblwrap"><table><tr><th>z</th>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => '<th>.0' + d + '</th>').join('') + '</tr>' + Array.from({ length: 31 }, (_, i) => i / 10).map(z => '<tr><td>' + z.toFixed(1) + '</td>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => '<td>' + m4.area0(z + d / 100).toFixed(4).slice(1) + '</td>').join('') + '</tr>').join('') + '</table><div class="mini">Area under the standard normal curve from 0 to z.</div></div></div>';
  h += '<article class="card" id="m4-tab"><h2><span class="num">4.6</span>Statistical tables (computed, match printed tables to 3–4 d.p.)</h2>' + tab + '</article>';
  h += UI.practice('M4', [
    { q: T`X is Poisson with \(P(X = 1) = 2P(X = 2)\). Find the mean and variance.`, src: 'Dec 2024 Q1d', a: T`\(m e^{-m} = 2\cdot\dfrac{m^2e^{-m}}{2}\) ⇒ m = 1. Mean = variance = 1.`, load: { id: 'm4-poi', v: { task: 'solve', a: '1', k: '2', b: '2' } } },
    { q: T`Heights of 500 students are normal with mean 68 in and s.d. 4 in. How many are (i) above 72, (ii) below 62, (iii) between 65 and 71?`, src: 'May 2022, Dec 2022, Dec 2025', a: T`(i) z = 1: 0.5 − 0.3413 = 0.1587 → ≈ 79. (ii) z = −1.5: 0.5 − 0.4332 = 0.0668 → ≈ 33. (iii) z = ±0.75: 2(0.2734) = 0.5468 → ≈ 273.`, load: { id: 'm4-nor', v: { task: 'prob', mu: '68', sd: '4', N: '500', type: 'between', a: '65', b: '71' } } },
    { q: T`X is normal with mean 10 and s.d. 4. Find (i) \(P(5 < X < 18)\), (ii) \(P(X < 12)\).`, src: 'Dec 2024 Q5b', a: T`(i) z = −1.25 and 2: 0.3944 + 0.4772 = 0.8716. (ii) z = 0.5: 0.5 + 0.1915 = 0.6915.`, load: { id: 'm4-nor', v: { task: 'prob', mu: '10', sd: '4', N: '', type: 'between', a: '5', b: '18' } } },
    { q: T`Breaking strengths of 10 wires: 578, 572, 570, 568, 572, 570, 570, 572, 596, 584 kg. Can the mean strength be 577 kg?`, src: 'May 2023 Q1d', a: T`\(\bar x = 575.2\), S = 8.70, t = −0.654; \(|t| < t_{0.05}(9) = 2.262\) → accept \(H_0\): mean can be 577 kg.`, load: { id: 'm4-t', v: { mode: 'one', d1: '578 572 570 568 572 570 570 572 596 584', mu: '577', tail: 'two', alpha: '0.05' } } },
    { q: T`Changes in BP of 12 patients: 5, 2, 8, −1, 3, 0, 6, −2, 1, 5, 0, 4. Does the drug increase BP?`, src: 'Dec 2022 Q1d, Dec 2024 Q4b', a: T`\(\bar d = 2.583\), S = 3.088, t = 2.898 &gt; \(t_{0.05}(11)\) one-tailed = 1.796 → reject \(H_0\): the drug increases BP.`, load: { id: 'm4-t', v: { mode: 'paired', d1: '5 2 8 -1 3 0 6 -2 1 5 0 4', tail: 'right', alpha: '0.05' } } },
    { q: T`Two samples of size 9 and 7 have means 196.42 and 198.82 and sums of squared deviations 26.94 and 18.73. Same population?`, src: 'May 2024 Q2b', a: T`S² = (26.94 + 18.73)/14 = 3.262, S = 1.806; t = −2.4/(1.806·0.504) = −2.637. \(|t| > t_{0.05}(14) = 2.145\) → reject \(H_0\): the means differ significantly.`, load: { id: 'm4-t', v: { mode: 'twoS', n1: '9', x1: '196.42', s1: '26.94', n2: '7', x2: '198.82', s2: '18.73', div: 'ss', tail: 'two', alpha: '0.05' } } },
    { q: T`Beans in four groups should be 9:3:3:1. Observed 882, 313, 287, 118 out of 1600. Does the experiment support the theory?`, src: 'May 2023 Q3a', a: T`E = 900, 300, 300, 100; χ² = 4.727 &lt; 7.815 (3 d.f.) → accept: data support the theory.`, load: { id: 'm4-chi', v: { mode: 'gof', obs: '882 313 287 118', emode: 'ratio', ev: '9 3 3 1', par: '0', alpha: '0.05' } } },
    { q: T`Literates: 83 smokers, 57 non-smokers; illiterates: 45 smokers, 68 non-smokers. Is there a relation between literacy and smoking?`, src: 'Dec 2022 Q3a, Dec 2024 Q6b', a: T`χ² = 9.476 &gt; 3.841 (1 d.f.) → reject independence: literacy and smoking are associated.`, load: { id: 'm4-chi', v: { mode: 'ind', tab: '83 57\n45 68', yates: 'no', alpha: '0.05' } } }
  ]);
  return h;
};
})();
