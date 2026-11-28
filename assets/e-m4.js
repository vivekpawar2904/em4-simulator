/* EM-4 Simulator — Module 4: Probability distributions and sampling theory */
(function (E) {
'use strict';
const m4 = E.m4 = {}; const f4 = x => E.fmt(x, 4), f3 = x => E.fmt(x, 3);

/* ---------- special functions ---------- */
m4.Phi = function (x) { // Hart / West double-precision normal CDF
  const XAbs = Math.abs(x); let c;
  if (XAbs > 37) c = 0;
  else {
    const ex = Math.exp(-XAbs * XAbs / 2);
    if (XAbs < 7.07106781186547) {
      let b = 3.52624965998911E-02 * XAbs + 0.700383064443688; b = b * XAbs + 6.37396220353165; b = b * XAbs + 33.912866078383; b = b * XAbs + 112.079291497871; b = b * XAbs + 221.213596169931; b = b * XAbs + 220.206867912376; c = ex * b;
      b = 8.83883476483184E-02 * XAbs + 1.75566716318264; b = b * XAbs + 16.064177579207; b = b * XAbs + 86.7807322029461; b = b * XAbs + 296.564248779674; b = b * XAbs + 637.333633378831; b = b * XAbs + 793.826512519948; b = b * XAbs + 440.413735824752; c = c / b;
    } else { let b = XAbs + 0.65; b = XAbs + 4 / b; b = XAbs + 3 / b; b = XAbs + 2 / b; b = XAbs + 1 / b; c = ex / b / 2.506628274631; }
  }
  return x > 0 ? 1 - c : c;
};
m4.area0 = z => m4.Phi(Math.abs(z)) - 0.5; // area between 0 and |z| (MU table)
const LG = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
m4.gammaln = function (x) { if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - m4.gammaln(1 - x); x -= 1; let a = LG[0]; const t = x + 7.5; for (let i = 1; i < 9; i++) a += LG[i] / (x + i); return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a); };
m4.gammaP = function (a, x) { // regularized lower incomplete gamma
  if (x <= 0) return 0;
  if (x < a + 1) { let ap = a, sum = 1 / a, del = sum; for (let n = 0; n < 1000; n++) { ap++; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-16) break; } return sum * Math.exp(-x + a * Math.log(x) - m4.gammaln(a)); }
  let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
  for (let i = 1; i < 1000; i++) { const an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-16) break; }
  return 1 - Math.exp(-x + a * Math.log(x) - m4.gammaln(a)) * h;
};
function betacf(a, b, x) { let qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < 1e-300) d = 1e-300; d = 1 / d; let h = d; for (let m = 1; m <= 1000; m++) { const m2 = 2 * m; let aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; h *= d * c; aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-16) break; } return h; }
m4.betaI = function (a, b, x) { if (x <= 0) return 0; if (x >= 1) return 1; const bt = Math.exp(m4.gammaln(a + b) - m4.gammaln(a) - m4.gammaln(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b; };
m4.tCDF = (t, v) => { const x = v / (v + t * t), p = 0.5 * m4.betaI(v / 2, 0.5, x); return t > 0 ? 1 - p : p; };
m4.chiCDF = (x, v) => m4.gammaP(v / 2, x / 2);
const bisect = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2; };
m4.zCrit = (alpha, tails) => bisect(z => m4.Phi(z) - (1 - alpha / tails), 0, 10);
m4.tCrit = (alpha, v, tails) => bisect(t => m4.tCDF(t, v) - (1 - alpha / tails), 0, 1000);
m4.chiCrit = (alpha, v) => bisect(x => m4.chiCDF(x, v) - (1 - alpha), 0, 2000);

/* ---------- normal ---------- */
m4.normal = function (mu, sd, N, type, a, b) {
  const steps = []; const z = x => (x - mu) / sd; let p;
  steps.push('Standard normal variate \\(Z = \\dfrac{X - \\mu}{\\sigma} = \\dfrac{X - ' + f4(mu) + '}{' + f4(sd) + '}\\). Table gives area from 0 to z (by symmetry the curve has area 0.5 on each side).');
  const A = zz => '\\(A(' + f4(Math.abs(zz)) + ') = ' + f4(m4.area0(zz)) + '\\)';
  if (type === 'gt') {
    const z1 = z(a); p = 1 - m4.Phi(z1);
    steps.push('X = ' + f4(a) + ' → \\(z = ' + f4(z1) + '\\). ' + A(z1) + '.');
    steps.push('\\(P(X > ' + f4(a) + ') = P(Z > ' + f4(z1) + ') = ' + (z1 >= 0 ? '0.5 - A(' + f4(z1) + ') = 0.5 - ' + f4(m4.area0(z1)) : '0.5 + A(' + f4(-z1) + ') = 0.5 + ' + f4(m4.area0(z1))) + ' = ' + f4(p) + '\\)');
  } else if (type === 'lt') {
    const z1 = z(a); p = m4.Phi(z1);
    steps.push('X = ' + f4(a) + ' → \\(z = ' + f4(z1) + '\\). ' + A(z1) + '.');
    steps.push('\\(P(X < ' + f4(a) + ') = P(Z < ' + f4(z1) + ') = ' + (z1 <= 0 ? '0.5 - ' + f4(m4.area0(z1)) : '0.5 + ' + f4(m4.area0(z1))) + ' = ' + f4(p) + '\\)');
  } else {
    if (b < a) [a, b] = [b, a];
    const z1 = z(a), z2 = z(b); p = m4.Phi(z2) - m4.Phi(z1);
    steps.push('X = ' + f4(a) + ' → \\(z_1 = ' + f4(z1) + '\\); X = ' + f4(b) + ' → \\(z_2 = ' + f4(z2) + '\\). ' + A(z1) + ', ' + A(z2) + '.');
    const how = (z1 < 0 && z2 > 0) ? 'A(' + f4(-z1) + ') + A(' + f4(z2) + ') = ' + f4(m4.area0(z1)) + ' + ' + f4(m4.area0(z2)) : 'A(' + f4(Math.max(Math.abs(z1), Math.abs(z2))) + ') - A(' + f4(Math.min(Math.abs(z1), Math.abs(z2))) + ') = ' + f4(Math.max(m4.area0(z1), m4.area0(z2))) + ' - ' + f4(Math.min(m4.area0(z1), m4.area0(z2)));
    steps.push('\\(P(' + f4(a) + ' < X < ' + f4(b) + ') = P(' + f4(z1) + ' < Z < ' + f4(z2) + ') = ' + how + ' = ' + f4(p) + '\\)' + ((z1 < 0) === (z2 > 0) ? ' (z values on opposite sides of 0, so add)' : ' (same side of 0, so subtract)'));
  }
  if (N) steps.push('Expected number \\(= N \\times P = ' + f4(N) + ' \\times ' + f4(p) + ' = ' + f4(N * p) + ' \\approx ' + Math.round(N * p) + '\\)');
  return { p, count: N ? N * p : null, steps };
};

/* ---------- Poisson / binomial ---------- */
m4.poissonP = (m, r) => Math.exp(-m + r * Math.log(m) - m4.gammaln(r + 1));
m4.poisson = function (m, r, kind) {
  const steps = []; let p = 0;
  steps.push('Poisson: \\(P(X = r) = \\dfrac{e^{-m} m^r}{r!}\\), mean = variance = m = ' + f4(m) + '.');
  if (kind === 'eq') { p = m4.poissonP(m, r); steps.push('\\(P(X = ' + r + ') = \\dfrac{e^{-' + f4(m) + '}(' + f4(m) + ')^{' + r + '}}{' + r + '!} = ' + f4(p) + '\\)'); }
  else {
    const terms = []; for (let k = 0; k <= (kind === 'le' ? r : r - 1); k++) { terms.push(m4.poissonP(m, k)); }
    const s = terms.reduce((a, b) => a + b, 0);
    if (kind === 'le') { p = s; steps.push('\\(P(X \\le ' + r + ') = \\sum_{k=0}^{' + r + '} P(X=k) = ' + terms.map(f4).join(' + ') + ' = ' + f4(p) + '\\)'); }
    else { p = 1 - s; steps.push('\\(P(X \\ge ' + r + ') = 1 - P(X \\le ' + (r - 1) + ') = 1 - (' + (terms.length ? terms.map(f4).join(' + ') : '0') + ') = ' + f4(p) + '\\)'); }
  }
  steps.push('Also: \\(E(X^2) = \\text{Var} + \\text{mean}^2 = m + m^2 = ' + f4(m + m * m) + '\\).');
  return { p, steps };
};
/* P(X=a) = k * P(X=b)  => m^{a-b} b!/a! = k */
m4.poissonSolve = function (a, k, b) {
  if (a === b) throw new Error('a and b must differ');
  const steps = []; const ratio = k * E.factorial(a) / E.factorial(b); const m = Math.pow(ratio, 1 / (a - b));
  steps.push('\\(\\dfrac{e^{-m} m^{' + a + '}}{' + a + '!} = ' + f4(k) + '\\cdot\\dfrac{e^{-m} m^{' + b + '}}{' + b + '!}\\)');
  steps.push('Cancel \\(e^{-m}\\): \\(m^{' + (a - b) + '} = ' + f4(k) + '\\times\\dfrac{' + a + '!}{' + b + '!} = ' + f4(ratio) + '\\)');
  if (!(m > 0) || !isFinite(m)) throw new Error('no positive solution for m');
  steps.push('\\(m = ' + f4(m) + '\\) (mean = variance = ' + f4(m) + ', \\(E(X^2) = m + m^2 = ' + f4(m + m * m) + '\\), \\(\\sigma = ' + f4(Math.sqrt(m)) + '\\))');
  return { m, steps };
};
m4.poissonFit = function (xs, fs) {
  const N = fs.reduce((a, b) => a + b, 0), S = xs.reduce((s, x, i) => s + x * fs[i], 0), m = S / N;
  const steps = [];
  steps.push('Mean \\(m = \\dfrac{\\sum f x}{\\sum f} = \\dfrac{' + f4(S) + '}{' + f4(N) + '} = ' + f4(m) + '\\)');
  steps.push('Expected frequency \\(= N\\,P(X = x) = ' + f4(N) + '\\,\\dfrac{e^{-' + f4(m) + '}(' + f4(m) + ')^x}{x!}\\). Use recursion \\(P(x+1) = \\dfrac{m}{x+1}P(x)\\).');
  const exp = xs.map(x => N * m4.poissonP(m, x));
  return { m, N, exp, steps };
};
m4.binomP = (n, p, r) => E.nCr(n, r) * Math.pow(p, r) * Math.pow(1 - p, n - r);

/* ---------- descriptive ---------- */
m4.summ = xs => { const n = xs.length, mean = xs.reduce((a, b) => a + b, 0) / n, ss = xs.reduce((a, x) => a + (x - mean) * (x - mean), 0); return { n, mean, ss, S: Math.sqrt(ss / (n - 1)), s: Math.sqrt(ss / n) }; };

function decide(stat, crit, tails, name, steps, absStat = true, upper = true) {
  const v = tails === 2 || absStat ? Math.abs(stat) : stat;
  let reject;
  if (tails === 2) reject = Math.abs(stat) > crit;
  else reject = upper ? stat > crit : stat < -crit;
  steps.push('<b>Decision:</b> ' + (tails === 2 ? '\\(|' + name + '| = ' + f4(Math.abs(stat)) + '\\)' : '\\(' + name + ' = ' + f4(stat) + '\\)') + (reject ? ' falls in the critical region ' : ' does not fall in the critical region ') + '(' + (tails === 2 ? '\\(|' + name + '| > ' + f3(crit) + '\\)' : upper ? '\\(' + name + ' > ' + f3(crit) + '\\)' : '\\(' + name + ' < -' + f3(crit) + '\\)') + '), so <b>' + (reject ? 'reject \\(H_0\\)' : 'accept (fail to reject) \\(H_0\\)') + '</b>.');
  return reject;
}
m4.decide = decide;

/* one-sample t. input: {data:[...]} or {n, mean, sd, sdDiv:'n'|'n-1'}; tail: 'two'|'right'|'left' */
m4.t1 = function (inp, mu0, alpha, tail) {
  const steps = []; let n, mean, S;
  if (inp.data) {
    const d = m4.summ(inp.data); n = d.n; mean = d.mean; S = d.S;
    steps.push('\\(n = ' + n + '\\), \\(\\bar x = \\dfrac{\\sum x}{n} = ' + f4(mean) + '\\), \\(\\sum (x - \\bar x)^2 = ' + f4(d.ss) + '\\), \\(S = \\sqrt{\\dfrac{\\sum (x-\\bar x)^2}{n-1}} = ' + f4(S) + '\\)');
  } else {
    n = inp.n; mean = inp.mean;
    if (inp.sdDiv === 'n') { S = inp.sd * Math.sqrt(n / (n - 1)); steps.push('Given sample s.d. \\(s = ' + f4(inp.sd) + '\\) (divisor n), so \\(S = s\\sqrt{\\tfrac{n}{n-1}} = ' + f4(S) + '\\). Equivalently \\(t = \\dfrac{\\bar x - \\mu}{s/\\sqrt{n-1}}\\).'); }
    else { S = inp.sd; steps.push('Given \\(S = ' + f4(S) + '\\) (divisor n − 1).'); }
  }
  const tails = tail === 'two' ? 2 : 1, df = n - 1;
  steps.push('\\(H_0: \\mu = ' + f4(mu0) + '\\); \\(H_1: \\mu ' + (tail === 'two' ? '\\ne' : tail === 'right' ? '>' : '<') + ' ' + f4(mu0) + '\\) (' + (tails === 2 ? 'two' : 'one') + '-tailed). Small sample → t-test, d.f. \\(= n - 1 = ' + df + '\\).');
  const t = (mean - mu0) / (S / Math.sqrt(n));
  steps.push('\\(t = \\dfrac{\\bar x - \\mu}{S/\\sqrt n} = \\dfrac{' + f4(mean) + ' - ' + f4(mu0) + '}{' + f4(S) + '/\\sqrt{' + n + '}} = ' + f4(t) + '\\)');
  const crit = m4.tCrit(alpha, df, tails);
  steps.push('Critical value \\(t_{' + alpha + '}\\) (' + (tails === 2 ? 'two' : 'one') + '-tailed, ' + df + ' d.f.) \\(= ' + f3(crit) + '\\) (from t-table).');
  const reject = decide(t, crit, tails, 't', steps, false, tail !== 'left');
  return { n, mean, S, t, df, crit, reject, steps };
};
/* two independent samples (pooled) */
m4.t2 = function (a, b, alpha, tail) {
  const steps = []; let n1, n2, m1, m2, ss1, ss2;
  if (a.data) { const d1 = m4.summ(a.data), d2 = m4.summ(b.data); n1 = d1.n; n2 = d2.n; m1 = d1.mean; m2 = d2.mean; ss1 = d1.ss; ss2 = d2.ss; steps.push('Sample 1: \\(n_1 = ' + n1 + ', \\bar x_1 = ' + f4(m1) + ', \\sum(x_1-\\bar x_1)^2 = ' + f4(ss1) + '\\). Sample 2: \\(n_2 = ' + n2 + ', \\bar x_2 = ' + f4(m2) + ', \\sum(x_2-\\bar x_2)^2 = ' + f4(ss2) + '\\).'); }
  else {
    n1 = a.n; n2 = b.n; m1 = a.mean; m2 = b.mean;
    if (a.sdDiv === 'n') { ss1 = n1 * a.sd * a.sd; ss2 = n2 * b.sd * b.sd; steps.push('Given s.d. with divisor n: \\(\\sum(x-\\bar x)^2 = n s^2\\): ' + f4(ss1) + ' and ' + f4(ss2) + '.'); }
    else { ss1 = (n1 - 1) * a.sd * a.sd; ss2 = (n2 - 1) * b.sd * b.sd; steps.push('Given S with divisor n − 1: \\(\\sum(x-\\bar x)^2 = (n-1)S^2\\): ' + f4(ss1) + ' and ' + f4(ss2) + '.'); }
  }
  const df = n1 + n2 - 2, S = Math.sqrt((ss1 + ss2) / df), tails = tail === 'two' ? 2 : 1;
  steps.push('\\(H_0: \\mu_1 = \\mu_2\\); \\(H_1: \\mu_1 ' + (tail === 'two' ? '\\ne' : tail === 'right' ? '>' : '<') + ' \\mu_2\\). d.f. \\(= n_1 + n_2 - 2 = ' + df + '\\).');
  steps.push('Pooled \\(S = \\sqrt{\\dfrac{\\sum(x_1-\\bar x_1)^2 + \\sum(x_2-\\bar x_2)^2}{n_1+n_2-2}} = \\sqrt{\\dfrac{' + f4(ss1) + ' + ' + f4(ss2) + '}{' + df + '}} = ' + f4(S) + '\\)');
  const t = (m1 - m2) / (S * Math.sqrt(1 / n1 + 1 / n2));
  steps.push('\\(t = \\dfrac{\\bar x_1 - \\bar x_2}{S\\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}} = \\dfrac{' + f4(m1) + ' - ' + f4(m2) + '}{' + f4(S) + '\\sqrt{\\frac{1}{' + n1 + '} + \\frac{1}{' + n2 + '}}} = ' + f4(t) + '\\)');
  const crit = m4.tCrit(alpha, df, tails);
  steps.push('Critical value \\(t_{' + alpha + '}\\) (' + (tails === 2 ? 'two' : 'one') + '-tailed, ' + df + ' d.f.) \\(= ' + f3(crit) + '\\).');
  const reject = decide(t, crit, tails, 't', steps, false, tail !== 'left');
  return { t, df, S, crit, reject, steps };
};
/* paired t: differences d = after - before (or given) */
m4.tPaired = function (d, alpha, tail) {
  const s = m4.summ(d), tails = tail === 'two' ? 2 : 1, df = s.n - 1; const steps = [];
  steps.push('Work with the differences d: \\(n = ' + s.n + '\\), \\(\\bar d = ' + f4(s.mean) + '\\), \\(\\sum(d - \\bar d)^2 = ' + f4(s.ss) + '\\), \\(S = ' + f4(s.S) + '\\).');
  steps.push('\\(H_0: \\mu_d = 0\\) (no change); \\(H_1: \\mu_d ' + (tail === 'two' ? '\\ne' : tail === 'right' ? '>' : '<') + ' 0\\). d.f. = ' + df + '.');
  const t = s.mean / (s.S / Math.sqrt(s.n));
  steps.push('\\(t = \\dfrac{\\bar d}{S/\\sqrt n} = \\dfrac{' + f4(s.mean) + '}{' + f4(s.S) + '/\\sqrt{' + s.n + '}} = ' + f4(t) + '\\)');
  const crit = m4.tCrit(alpha, df, tails);
  steps.push('Critical value (' + (tails === 2 ? 'two' : 'one') + '-tailed, ' + df + ' d.f.) \\(= ' + f3(crit) + '\\).');
  const reject = decide(t, crit, tails, 't', steps, false, tail !== 'left');
  return { t, df, crit, reject, steps, mean: s.mean, S: s.S };
};
/* large-sample z test for mean */
m4.z1 = function (n, mean, sd, mu0, alpha, tail) {
  const steps = [], tails = tail === 'two' ? 2 : 1, z = (mean - mu0) / (sd / Math.sqrt(n));
  steps.push('Large sample (n = ' + n + ' > 30) → z-test. \\(H_0: \\mu = ' + f4(mu0) + '\\).');
  steps.push('\\(z = \\dfrac{\\bar x - \\mu}{\\sigma/\\sqrt n} = \\dfrac{' + f4(mean) + ' - ' + f4(mu0) + '}{' + f4(sd) + '/\\sqrt{' + n + '}} = ' + f4(z) + '\\)');
  const crit = m4.zCrit(alpha, tails);
  steps.push('Critical value \\(z_{' + alpha + '} = ' + f3(crit) + '\\) (' + (tails === 2 ? 'two' : 'one') + '-tailed).');
  const reject = decide(z, crit, tails, 'z', steps, false, tail !== 'left');
  return { z, crit, reject, steps };
};
m4.z2 = function (n1, m1, s1, n2, m2, s2, alpha, tail) {
  const steps = [], tails = tail === 'two' ? 2 : 1, se = Math.sqrt(s1 * s1 / n1 + s2 * s2 / n2), z = (m1 - m2) / se;
  steps.push('Large samples → \\(z = \\dfrac{\\bar x_1 - \\bar x_2}{\\sqrt{\\frac{\\sigma_1^2}{n_1} + \\frac{\\sigma_2^2}{n_2}}} = \\dfrac{' + f4(m1) + ' - ' + f4(m2) + '}{' + f4(se) + '} = ' + f4(z) + '\\)');
  const crit = m4.zCrit(alpha, tails);
  steps.push('Critical value \\(= ' + f3(crit) + '\\).');
  const reject = decide(z, crit, tails, 'z', steps, false, tail !== 'left');
  return { z, crit, reject, steps };
};

/* chi-square goodness of fit. expected given directly, or ratios (scaled to total). params = no. of parameters estimated from data */
m4.chiGOF = function (obs, expIn, ratios, alpha, params) {
  const steps = [], N = obs.reduce((a, b) => a + b, 0); let exp;
  if (ratios) { const R = ratios.reduce((a, b) => a + b, 0); exp = ratios.map(r => N * r / R); steps.push('Expected frequencies in the ratio ' + ratios.join(' : ') + ' out of N = ' + f4(N) + ': ' + exp.map(f4).join(', ') + '.'); }
  else if (expIn) { exp = expIn; steps.push('Expected frequencies given: ' + exp.map(f4).join(', ') + '.'); }
  else { exp = obs.map(() => N / obs.length); steps.push('\\(H_0\\): the distribution is uniform, so each expected frequency \\(= ' + f4(N) + '/' + obs.length + ' = ' + f4(N / obs.length) + '\\).'); }
  const rows = obs.map((o, i) => [o, exp[i], (o - exp[i]) * (o - exp[i]) / exp[i]]);
  const chi = rows.reduce((a, r) => a + r[2], 0), df = obs.length - 1 - (params || 0);
  steps.push('\\(\\chi^2 = \\sum \\dfrac{(O - E)^2}{E} = ' + rows.map(r => f4(r[2])).join(' + ') + ' = ' + f4(chi) + '\\)');
  steps.push('d.f. \\(= k - 1' + (params ? ' - ' + params : '') + ' = ' + df + '\\)' + (exp.some(e => e < 5) ? ' (note: some E &lt; 5 — classes are usually pooled first)' : '') + '.');
  const crit = m4.chiCrit(alpha, df);
  steps.push('Table value \\(\\chi^2_{' + alpha + '}(' + df + ') = ' + f3(crit) + '\\).');
  const reject = chi > crit;
  steps.push('<b>Decision:</b> \\(\\chi^2 = ' + f4(chi) + (reject ? ' > ' : ' < ') + f3(crit) + '\\), so <b>' + (reject ? 'reject \\(H_0\\)' : 'accept \\(H_0\\)') + '</b> — ' + (reject ? 'the fit is not good / the data do not support the hypothesis.' : 'the fit is good / the data support the hypothesis.'));
  return { exp, rows, chi, df, crit, reject, steps };
};
m4.chiIndep = function (T, alpha, yates) {
  const r = T.length, c = T[0].length, R = T.map(row => row.reduce((a, b) => a + b, 0)), Cc = T[0].map((_, j) => T.reduce((a, row) => a + row[j], 0)), N = R.reduce((a, b) => a + b, 0);
  const steps = []; const Ex = T.map((row, i) => row.map((_, j) => R[i] * Cc[j] / N));
  const useY = yates && r === 2 && c === 2;
  steps.push('\\(H_0\\): the two attributes are independent. Expected \\(E_{ij} = \\dfrac{(\\text{row total})(\\text{column total})}{N}\\), N = ' + f4(N) + '.');
  steps.push('Expected table: \\(' + E.M.tex(Ex.map(rw => rw.map(x => ({ tex: () => f4(x) }))) ) + '\\)');
  let chi = 0; const parts = [];
  T.forEach((row, i) => row.forEach((o, j) => { const e = Ex[i][j]; const d = useY ? Math.max(0, Math.abs(o - e) - 0.5) : o - e; const v = d * d / e; chi += v; parts.push(v); }));
  steps.push('\\(\\chi^2 = \\sum \\dfrac{(' + (useY ? '|O - E| - 0.5' : 'O - E') + ')^2}{E} = ' + parts.map(f4).join(' + ') + ' = ' + f4(chi) + '\\)' + (useY ? ' (Yates\' correction)' : ''));
  const df = (r - 1) * (c - 1), crit = m4.chiCrit(alpha, df);
  steps.push('d.f. \\(= (r-1)(c-1) = ' + df + '\\); table value \\(\\chi^2_{' + alpha + '}(' + df + ') = ' + f3(crit) + '\\).');
  const reject = chi > crit;
  steps.push('<b>Decision:</b> \\(\\chi^2 = ' + f4(chi) + (reject ? ' > ' : ' < ') + f3(crit) + '\\), so <b>' + (reject ? 'reject \\(H_0\\): the attributes are associated (not independent)' : 'accept \\(H_0\\): the attributes are independent') + '</b>.');
  return { Ex, chi, df, crit, reject, steps };
};
})(EM4);
(function (E) {
const m4 = E.m4, f4 = x => E.fmt(x, 4);
m4.invPhi = p => { let lo = -40, hi = 40; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (m4.Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
/* p1 = fraction BELOW a, p2 = fraction ABOVE b  -> mean, sd */
m4.normalFromPercent = function (a, p1, b, p2) {
  const z1 = m4.invPhi(p1), z2 = m4.invPhi(1 - p2), steps = [];
  steps.push('\\(P(X < ' + f4(a) + ') = ' + f4(p1) + '\\) → area between 0 and z is \\(|0.5 - ' + f4(p1) + '| = ' + f4(Math.abs(0.5 - p1)) + '\\) → \\(z_1 = ' + f4(z1) + '\\) (from the table; negative because the value is below the mean' + (p1 > 0.5 ? ' — here above' : '') + ').');
  steps.push('\\(P(X > ' + f4(b) + ') = ' + f4(p2) + '\\) → area between 0 and z is \\(|0.5 - ' + f4(p2) + '| = ' + f4(Math.abs(0.5 - p2)) + '\\) → \\(z_2 = ' + f4(z2) + '\\).');
  steps.push('So \\(\\dfrac{' + f4(a) + ' - \\mu}{\\sigma} = ' + f4(z1) + '\\) and \\(\\dfrac{' + f4(b) + ' - \\mu}{\\sigma} = ' + f4(z2) + '\\), i.e. \\(\\mu + ' + f4(z1) + '\\sigma = ' + f4(a) + '\\) and \\(\\mu + ' + f4(z2) + '\\sigma = ' + f4(b) + '\\).');
  const sd = (b - a) / (z2 - z1), mu = a - z1 * sd;
  steps.push('Subtracting: \\(\\sigma = \\dfrac{' + f4(b) + ' - ' + f4(a) + '}{' + f4(z2) + ' - (' + f4(z1) + ')} = ' + f4(sd) + '\\), then \\(\\mu = ' + f4(mu) + '\\).');
  steps.push('(With 2-decimal table z values the answer may differ slightly in the 2nd decimal — that is fine in the exam.)');
  return { mu, sd, z1, z2, steps };
};
})(EM4);
