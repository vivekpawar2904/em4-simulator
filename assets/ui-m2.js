/* Module 2 — Complex integration */
(function () {
'use strict';
const T = UI.T, E = EM4;
const zt = c => c.sign() < 0 ? 'z + ' + c.abs().tex() : 'z - ' + c.tex();
TABS.m2 = function () {
  let h = UI.subnav([['c20', '2.0 Concepts'], ['m2-line', '2.1 Line integral'], ['m2-res', '2.2 Residues / Cauchy formula'], ['m2-lau', '2.3 Taylor & Laurent'], ['m2-lau2', '2.4 Laurent (any centre)'], ['M2prac', 'Practice']]);
  h += UI.concept('2.0', 'Complex integration in plain words <span class="chip lec">Module 2 · 7 hrs (highest weight) · CO2</span>', T`
<div class="grid2"><div>
<div class="box feyn"><b>Line integral</b> = walk along a path C in the z-plane and keep adding \(f(z)\,dz\). Write \(z = x + iy\), \(dz = dx + i\,dy\), express x and y using one parameter (t, or x itself) and integrate like ordinary calculus.</div>
<div class="box formula"><b>Cauchy's integral theorem:</b> if f is analytic inside and on a closed curve C, \(\oint_C f(z)\,dz = 0\) (also for multiply connected regions, taking all boundaries).<br><b>Cauchy's integral formula:</b> \(\oint_C \dfrac{f(z)}{z-a}dz = 2\pi i\,f(a)\), and \(\oint_C \dfrac{f(z)}{(z-a)^{n+1}}dz = \dfrac{2\pi i}{n!}f^{(n)}(a)\) for a inside C.</div>
<div class="box tip"><b>Analytic test:</b> f is analytic if Cauchy–Riemann holds: \(u_x = v_y,\ u_y = -v_x\). Polynomials in z, \(e^z\), sin z are analytic → the integral depends only on the end points. \(\bar z\), \(|z|\), \(x^2 + iy\) are <b>not</b> → the path matters.</div>
</div><div>
<div class="box formula"><b>Series:</b> Taylor (inside a disc where f is analytic): \(f(z) = \sum a_n (z-a)^n\). Laurent (in an annulus): \(f(z) = \sum_{n=0}^\infty a_n(z-a)^n + \sum_{n=1}^\infty \dfrac{b_n}{(z-a)^n}\). Key tool: \(\dfrac{1}{1-t} = 1 + t + t^2 + \cdots,\ |t| < 1\).</div>
<div class="box formula"><b>Singularities:</b> zero of f: \(f(a) = 0\). Pole of order m: \((z-a)^m f(z)\) is finite and non-zero at a. Residue = coefficient \(b_1\) of \(\dfrac{1}{z-a}\).<br>Simple pole: \(\text{Res} = \lim_{z\to a}(z-a)f(z)\) (or \(\dfrac{\phi(a)}{\psi'(a)}\) for \(f = \phi/\psi\)).<br>Order m: \(\text{Res} = \dfrac{1}{(m-1)!}\lim_{z\to a}\dfrac{d^{m-1}}{dz^{m-1}}[(z-a)^m f(z)]\).</div>
<div class="box formula"><b>Residue theorem:</b> \(\oint_C f(z)\,dz = 2\pi i \times\) (sum of residues at poles <b>inside</b> C).</div>
<div class="box tip"><b>Exam routine — "P-I-R-S":</b> find <b>P</b>oles, check which are <b>I</b>nside \(|z - z_0| = r\) (distance &lt; r), find each <b>R</b>esidue, <b>S</b>um × \(2\pi i\).</div>
</div></div>`);
  const pathOpts = [['line', 'straight line z₁ → z₂'], ['poly', 'broken line through points'], ['yx', 'curve y = g(x)'], ['xy', 'curve x = g(y)'], ['arc', 'circle arc |z − c| = r']];
  h += UI.calc({
    id: 'm2-line', num: '2.1', title: 'Line integral ∫ f(z) dz along a path', chip: 'Q1 (5 marks) every year',
    intro: 'f may use x, y and z (= x + iy), i, e.g. <code>x^2+i*y</code>, <code>conj(z)</code>, <code>abs(z)</code>, <code>z^2</code>. Angles in radians (pi allowed).',
    fields: UI.field('f(z)', 'f', 'x^2+i*y') + UI.field('Path', 'path', 'yx', { type: 'select', options: pathOpts }) +
      UI.field('from z₁', 'z1', '0', { show: 'path=line' }) + UI.field('to z₂', 'z2', '1+i', { show: 'path=line' }) +
      UI.field('points (comma separated)', 'pts', '0, 1, 1+i', { show: 'path=poly' }) +
      UI.field('y = g(x)', 'gx', 'x^2', { show: 'path=yx' }) + UI.field('x from', 'x1', '0', { show: 'path=yx' }) + UI.field('x to', 'x2', '1', { show: 'path=yx' }) +
      UI.field('x = g(y)', 'gy', 'y^2', { show: 'path=xy' }) + UI.field('y from', 'y1', '0', { show: 'path=xy' }) + UI.field('y to', 'y2', '1', { show: 'path=xy' }) +
      UI.field('centre c', 'c', '0', { show: 'path=arc' }) + UI.field('radius r', 'r', '1', { show: 'path=arc' }) + UI.field('θ from', 't1', '3*pi/2', { show: 'path=arc' }) + UI.field('θ to', 't2', 'pi/2', { show: 'path=arc' }),
    onChange: (f, form) => UI.showIf(form),
    examples: [
      { label: '(x²+iy) along y = x²', v: { f: 'x^2+i*y', path: 'yx', gx: 'x^2', x1: '0', x2: '1' } },
      { label: 'same along y = x', v: { f: 'x^2+i*y', path: 'line', z1: '0', z2: '1+i' } },
      { label: '|z| left half circle (May 2023)', v: { f: 'abs(z)', path: 'arc', c: '0', r: '1', t1: '3*pi/2', t2: 'pi/2' } },
      { label: 'x²−2iy, y = 2x² to 3+18i (May 2025)', v: { f: 'x^2-2*i*y', path: 'yx', gx: '2*x^2', x1: '0', x2: '3' } }],
    solve(f) {
      const p = f.path.value; let path;
      if (p === 'line') path = { type: 'line', z1: f.z1.value, z2: f.z2.value };
      else if (p === 'poly') path = { type: 'poly', pts: f.pts.value.split(',').map(s => s.trim()).filter(Boolean) };
      else if (p === 'yx') path = { type: 'yx', g: f.gx.value, x1: f.x1.value, x2: f.x2.value };
      else if (p === 'xy') path = { type: 'xy', g: f.gy.value, y1: f.y1.value, y2: f.y2.value };
      else path = { type: 'arc', c: f.c.value, r: f.r.value, t1: f.t1.value, t2: f.t2.value };
      const r = E.m2.lineIntegral(f.f.value, path);
      return { answer: '\\(\\int_C f(z)\\,dz = ' + E.ctex(r.value, 6) + '\\)' + (E.ctex(r.value, 6) !== E.cdec(r.value, 6) ? ' ≈ ' + E.cdec(r.value, 6) : ''), steps: r.steps };
    }
  });
  h += UI.calc({
    id: 'm2-res', num: '2.2', title: 'Residue theorem / Cauchy integral formula: ∮ f(z) dz', chip: '6–8 marks every year',
    intro: 'Numerator: any expression in z (e.g. <code>exp(2*z)</code>, <code>sin(pi*z^2)+cos(pi*z^2)</code>, <code>z-1</code>). Denominator: a polynomial in z, factored or not (e.g. <code>(z-1)^2*(z+2)</code>, <code>z^2+1</code>).',
    fields: UI.field('Numerator φ(z)', 'num', 'sin(pi*z^2)+cos(pi*z^2)') + UI.field('Denominator ψ(z)', 'den', '(z-1)*(z-2)') + UI.field('Contour centre z₀', 'c', '0', { hint: '|z − z₀| = r' }) + UI.field('radius r', 'r', '3'),
    examples: [
      { label: 'sin πz²+cos πz² / (z−1)(z−2), |z|=3', v: { num: 'sin(pi*z^2)+cos(pi*z^2)', den: '(z-1)*(z-2)', c: '0', r: '3' } },
      { label: 'e^{2z}/(z+1)⁴, |z|=2', v: { num: 'exp(2*z)', den: '(z+1)^4', c: '0', r: '2' } },
      { label: '(1−2z)/z(z−1)(z−2), |z|=1.5', v: { num: '1-2*z', den: 'z*(z-1)*(z-2)', c: '0', r: '1.5' } },
      { label: '(z+4)/(z²+2z+5), |z+1−i|=2', v: { num: 'z+4', den: 'z^2+2*z+5', c: '-1+i', r: '2' } }],
    solve(f) {
      const r = E.m2.residues(f.num.value, f.den.value, { c: f.c.value, r: f.r.value });
      const k = r.sum.scale(2);
      return { answer: '\\(\\oint_C f(z)\\,dz = 2\\pi i\\,(' + E.ctex(r.sum, 6) + ')\\) ≈ ' + E.cdec(r.value, 6) + (r.onContour ? ' <b class="bad">(pole on contour!)</b>' : ''), steps: r.steps };
    }
  });
  h += UI.calc({
    id: 'm2-lau', num: '2.3', title: 'Taylor & Laurent series of (pz + q) / ((z − a)(z − b)) about z = 0', chip: '6 marks, frequent',
    intro: 'Gives all three regions: |z| &lt; |a| (Taylor), |a| &lt; |z| &lt; |b| and |z| &gt; |b| (Laurent).',
    fields: UI.field('p (coefficient of z)', 'p', '0') + UI.field('q (constant)', 'q', '1') + UI.field('a', 'a', '1') + UI.field('b', 'b', '3') + UI.field('terms per series', 'n', '4'),
    examples: [{ label: '1/((z−1)(z−3))', v: { p: '0', q: '1', a: '1', b: '3' } }, { label: '1/((z+1)(z−2))', v: { p: '0', q: '1', a: '-1', b: '2' } }, { label: '(z)/((z−1)(z−2))', v: { p: '1', q: '0', a: '1', b: '2' } }],
    solve(f) {
      const r = E.m2.laurent(f.p.value, f.q.value, f.a.value, f.b.value, Math.min(8, Math.max(2, parseInt(f.n.value, 10) || 4)));
      const pre = r.regions.map(g => '<div class="box formula"><b>Region \\(' + g.name + '\\)</b> — ' + g.kind + '<br>' + g.text + '</div>').join('');
      return { answer: '\\(f(z) = \\dfrac{' + r.A.tex() + '}{' + zt(r.lo) + '} + \\dfrac{' + r.B.tex() + '}{' + zt(r.hi) + '}\\) — expansions below', pre, steps: r.steps };
    }
  });
  h += UI.calc({
    id: 'm2-lau2', num: '2.4', title: 'Laurent series of N(z) / ((z − a₁)(z − a₂)…) about any point', chip: '8 marks (3 poles, or "about z = −1")',
    intro: 'For 3 simple poles or a centre other than 0. Numerator coefficients from the highest power (7z − 2 → <code>7 -2</code>; z → <code>1 0</code>). Poles: distinct numbers, comma separated (z(z−2)(z+1) → <code>0, 2, -1</code>).',
    fields: UI.field('Numerator coefficients', 'num', '7 -2') + UI.field('Poles', 'poles', '0, 2, -1') + UI.field('Expand about z =', 'c', '-1') + UI.field('terms per series', 'n', '4'),
    examples: [{ label: '(7z−2)/(z(z−2)(z+1)) about −1 (Dec 2025)', v: { num: '7 -2', poles: '0, 2, -1', c: '-1' } }, { label: 'z/((z−1)(z−2)) about −2 (May 2025)', v: { num: '1 0', poles: '1, 2', c: '-2' } }, { label: '(4z+3)/(z(z−3)(z+2)) (May 2024)', v: { num: '4 3', poles: '3, 0, -2', c: '0' } }],
    solve(f) {
      const r = E.m2.laurentGen(f.num.value.trim().split(/[\s,]+/), f.poles.value.split(/[,;]+/).map(x => x.trim()).filter(Boolean), f.c.value.trim() || '0', Math.min(8, Math.max(2, parseInt(f.n.value, 10) || 4)));
      const pre = r.regions.map(g => '<div class="box formula"><b>Region \\(' + g.name + '\\)</b> — ' + g.kind + '<br>' + g.text + '</div>').join('');
      return { answer: '\\(f(z) = ' + r.fTex + '\\) has ' + r.regions.length + ' expansion' + (r.regions.length > 1 ? 's' : '') + ' about \\(z = ' + r.c.tex() + '\\): ' + r.regions.map(g => '\\(' + g.name + '\\)').join(', '), pre, steps: r.steps };
    }
  });
  h += UI.practice('M2', [
    { q: T`Evaluate \(\int_0^{1+i}(x^2 + iy)\,dz\) along (i) \(y = x\), (ii) \(y = x^2\).`, src: 'Dec 2022 Q1b type', a: T`Both paths give \(-\tfrac16 + \tfrac56 i\). (Here the two answers happen to be equal even though \(x^2+iy\) is not analytic — always compute both.)`, load: { id: 'm2-line', v: { f: 'x^2+i*y', path: 'yx', gx: 'x^2', x1: '0', x2: '1' } } },
    { q: T`Evaluate \(\int_C |z|\,dz\) where C is the left half of the unit circle from \(-i\) to \(i\).`, src: 'May 2023 Q1b', a: T`On \(|z| = 1\), \(|z| = 1\), so the integral is \(\int dz = i - (-i) = 2i\).`, load: { id: 'm2-line', v: { f: 'abs(z)', path: 'arc', c: '0', r: '1', t1: '3*pi/2', t2: 'pi/2' } } },
    { q: T`Evaluate \(\int f(z)\,dz\), \(f = x^2 - 2iy\), along \(y = 2x^2\) from \(z = 0\) to \(z = 3 + 18i\).`, src: 'May 2025 Q1b', a: T`\(x = t, y = 2t^2, dz = (1 + 4it)dt\): \(\int_0^3 (t^2 - 4it^2)(1 + 4it)\,dt = \int_0^3 (t^2 + 16t^3)\,dt + i\int_0^3(4t^3 - 4t^2)\,dt = 333 + 45i\).`, load: { id: 'm2-line', v: { f: 'x^2-2*i*y', path: 'yx', gx: '2*x^2', x1: '0', x2: '3' } } },
    { q: T`Integrate \(f(z) = x^2 + ixy\) from A(1, 1) to B(2, 4) along \(y = x^2\).`, src: 'Dec 2024 Q1b', a: T`\(x = t, y = t^2, dz = (1 + 2it)dt\): \(\int_1^2 (t^2 + it^3)(1 + 2it)\,dt = \int_1^2 (t^2 - 2t^4)dt + i\int_1^2 3t^3 dt = -\tfrac{151}{15} + \tfrac{45}{4}i\).`, load: { id: 'm2-line', v: { f: 'x^2+i*x*y', path: 'yx', gx: 'x^2', x1: '1', x2: '2' } } },
    { q: T`Evaluate \(\oint_C \dfrac{\sin\pi z^2 + \cos\pi z^2}{(z-1)(z-2)}dz\), C: \(|z| = 3\).`, src: 'May 2022 Q3B', a: T`Both poles inside. Res at 1 = \(\dfrac{\sin\pi + \cos\pi}{1-2} = 1\); at 2 = \(\dfrac{\sin 4\pi + \cos 4\pi}{1} = 1\). Integral \(= 2\pi i(2) = 4\pi i\).`, load: { id: 'm2-res', v: { num: 'sin(pi*z^2)+cos(pi*z^2)', den: '(z-1)*(z-2)', c: '0', r: '3' } } },
    { q: T`Evaluate \(\oint_C \dfrac{e^{2z}}{(z+1)^4}dz\), C: \(|z| = 2\).`, src: 'Cauchy integral formula, standard', a: T`Pole of order 4 at −1 (inside): \(\dfrac{2\pi i}{3!}\dfrac{d^3}{dz^3}e^{2z}\Big|_{-1} = \dfrac{2\pi i}{6}\cdot 8e^{-2} = \dfrac{8\pi i}{3e^2} \approx 1.1338i\).`, load: { id: 'm2-res', v: { num: 'exp(2*z)', den: '(z+1)^4', c: '0', r: '2' } } },
    { q: T`Expand \(f(z) = \dfrac{1}{(z-1)(z-3)}\) in (i) \(|z| < 1\), (ii) \(1 < |z| < 3\), (iii) \(|z| > 3\).`, src: 'same 3 regions as Dec 2022 Q3b', a: T`\(f = -\tfrac12\tfrac{1}{z-1} + \tfrac12\tfrac{1}{z-3}\). (i) \(\tfrac13 + \tfrac49 z + \tfrac{13}{27}z^2 + \cdots\) (ii) \(-\tfrac12\sum \tfrac{1}{z^{n+1}} - \tfrac16\sum\left(\tfrac z3\right)^n\) (iii) \(\tfrac{1}{z^2} + \tfrac{4}{z^3} + \tfrac{13}{z^4} + \cdots\)`, load: { id: 'm2-lau', v: { p: '0', q: '1', a: '1', b: '3' } } }
  ]);
  return h;
};
})();
