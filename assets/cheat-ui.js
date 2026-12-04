/* EM-4 Simulator — Feynman cheat sheet: every PYQ concept explained simply, with a solved answer for every past-paper question.
   Text: cheat-m1..m6.js · worked solutions: cheat-solved.js (generated from the site's own calculators) · PYQ data: pyq-*.js */
(function () {
'use strict';
const CH = window.CHEAT, PY = window.PYQ; if (!CH || !PY) return;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const order = Object.keys(PY.papers);
const MODS = { m1: 'Matrices', m2: 'Complex integration', m3: 'Z-transform', m4: 'Probability & sampling', m5: 'Linear programming', m6: 'Non-linear programming' };
CH.PDF = 'cheatsheet/EM4-Feynman-Cheat-Sheet.pdf';
const sig = l => JSON.stringify({ id: l.id, v: l.v });
const qid = (q) => 'fyq-' + q.p + '-' + q.n.replace(/[^A-Za-z0-9]+/g, '');
const pn = q => q.p + ' ' + q.n;
// first (earliest paper) occurrence of each repeated question
const first = {};
Object.keys(PY.mods).forEach(k => PY.mods[k].concepts.forEach(c => c.qs.forEach(q => { if (!q.rep) return; const f = first[q.rep]; if (!f || order.indexOf(q.p) < order.indexOf(f.p)) first[q.rep] = q; })));
const count = {}; Object.keys(PY.mods).forEach(k => PY.mods[k].concepts.forEach(c => c.qs.forEach(q => { if (q.rep) count[q.rep] = (count[q.rep] || 0) + 1; })));
CH.stats = function () { let concepts = 0, qs = 0; Object.keys(PY.mods).forEach(k => PY.mods[k].concepts.forEach(c => { if (c.qs.length) { concepts++; qs += c.qs.length; } })); return { concepts, qs }; };
const solHTML = (q, withPre) => (q.loads || []).filter(l => l.id).map(l => {
  const s = CH.SOL[sig(l)]; if (!s) return '';
  return (l.label ? '<div class="fy-part">' + esc(l.label) + '</div>' : '') + (s.s.length ? '<ol class="steps">' + s.s.map(x => '<li>' + x + '</li>').join('') + '</ol>' : '') + (withPre && s.p && !(withPre === 'print' && /^m5-(smx|dsx)$/.test(l.id)) ? '<div class="fy-pre">' + s.p + '</div>' : withPre === 'print' && s.p && /^m5-/.test(l.id) ? '<div class="mini">(Full simplex tables: open this question in the online calculator.)</div>' : '') + (s.x || '');
}).join('');
const ansHTML = q => {
  if (CH.F[pn(q)]) return CH.F[pn(q)];
  const L = (q.loads || []).filter(l => l.id);
  return L.map(l => { const s = CH.SOL[sig(l)]; if (!s) return ''; const lau = /^m2-lau/.test(l.id) || l.id === 'm5-bas'; return (L.length > 1 || l.label ? '<b>' + esc(l.label || '') + ':</b> ' : '') + s.a + (lau && s.p ? '<div class="fy-pre">' + s.p + '</div>' : ''); }).join('<br>') || (q.note || '');
};
const btns = q => (q.loads || []).map(l => l.id ? '<button type="button" class="btn sm lec" data-load=\'' + sig(l).replace(/'/g, '&#39;').replace(/</g, '\\u003c') + '\'>▶ ' + esc(l.label ? 'Open ' + l.label + ' in calculator' : 'Open in calculator') + '</button>' : '<button type="button" class="btn sm" data-go="' + esc(l.go) + '">Open the concept card</button>').join(' ');
function qHTML(k, c, q, print) {
  const f = q.rep && first[q.rep], isRepeat = f && f !== q;
  let h = '<div class="fy-q prac" id="' + qid(q) + '"><div class="fy-qh"><span class="chip pap">' + esc(PY.papers[q.p]) + '</span> <b>' + esc(q.n) + '</b> <span class="mini">' + q.m + ' marks</span>' +
    (q.rep && count[q.rep] > 1 ? ' <span class="chip rep">Repeated ' + count[q.rep] + '×</span>' : '') + '</div><div class="fy-qt">' + q.t + '</div>';
  h += '<div class="fy-angle"><b>What it is really asking:</b> ' + (CH.A[pn(q)] || '') + '</div>';
  if (q.note) h += '<div class="fy-note"><b>Note:</b> ' + q.note + '</div>';
  h += '<div class="fy-ans"><span class="fy-ans-l">Answer</span>' + ansHTML(q) + '</div>';
  const hasSteps = (q.loads || []).some(l => l.id && CH.SOL[sig(l)] && CH.SOL[sig(l)].s.length);
  if (isRepeat) h += '<div class="mini fy-same">Same question as <a href="#' + qid(f) + '">' + esc(PY.papers[f.p] + ' ' + f.n) + '</a>, so the working is identical.</div>';
  if (hasSteps) {
    if (print) { if (!isRepeat) h += '<div class="fy-sol"><b>Step-by-step solution</b>' + solHTML(q, 'print') + '</div>'; }
    else h += '<details class="fy-sol"' + '><summary>Show the step-by-step solution</summary><div class="fy-solbody" data-q="' + esc(k + '|' + c.key + '|' + c.qs.indexOf(q)) + '"></div></details>';
  }
  if (!print) h += '<div class="row">' + btns(q) + '</div>';
  return h + '</div>';
}
function conceptHTML(k, c, i, print) {
  const t = CH.C[k + '.' + c.key]; if (!t || !c.qs.length) return '';
  const s = PY.stats(c), n = k.replace('m', '');
  let h = '<article class="card fy-c fy-' + k + '" id="fy-' + k + '-' + c.key + '"><h2><span class="num">' + n + '.' + String.fromCharCode(97 + i) + '</span>' + esc(c.title) + '</h2>' +
    '<div class="fy-meta"><span class="chip pr-' + s.pr[1] + '">' + s.pr[0] + '</span> <span class="chip">asked ' + s.times + '× in ' + s.papers + '/8 papers</span> <span class="chip">typically ' + s.marks + ' marks</span></div>' +
    '<div class="fy-idea"><span class="fy-k">The idea in one line</span>' + t.idea + '</div>' +
    '<div class="fy-grid"><div class="fy-box fy-feyn"><span class="fy-k">Explain it like I\'m 12</span>' + t.feyn + '</div>' +
    '<div class="fy-box fy-ex"><span class="fy-k">Real-life example</span>' + t.ex + (c.industry ? '<div class="mini fy-ind"><b>Used in industry:</b> ' + c.industry + '</div>' : '') + '</div></div>' +
    (print || !(window.VIZ && VIZ.specs[k + '.' + c.key]) ? '' : '<div class="fy-viz" id="viz-' + k + '-' + c.key + '" data-viz="' + k + '.' + c.key + '"></div>') +
    '<div class="fy-grid"><div class="fy-box fy-rec"><span class="fy-k">How to solve it</span><ol>' + t.recipe.map(r => '<li>' + r + '</li>').join('') + '</ol></div>' +
    '<div class="fy-box fy-trap"><span class="fy-k">Exam trap</span>' + t.trap + (print ? '' : '<div class="row" style="margin-top:8px"><button type="button" class="btn sm" data-go="' + esc(c.calc) + '">Open the calculator</button></div>') + '</div></div>' +
    '<h3 class="fy-h3">Every PYQ on this concept (' + c.qs.length + ')</h3>';
  const qs = c.qs.slice().sort((a, b) => order.indexOf(a.p) - order.indexOf(b.p));
  h += qs.map(q => qHTML(k, c, q, print)).join('');
  return h + '</article>';
}
CH.render = function (opt) {
  const print = !!(opt && opt.print), st = CH.stats();
  let h = '<article class="card fy-hero" id="fy-top"><h2><span class="num">★</span>Feynman cheat sheet: every PYQ concept, explained simply</h2>' +
    '<p>Richard Feynman\'s rule: <i>if you can\'t explain it simply, you don\'t understand it.</i> Each concept below follows his four steps:</p>' +
    '<div class="fy-steps"><div><b>1</b>The idea in one line</div><div><b>2</b>Explain it like I\'m 12</div><div><b>3</b>A real-life example</div><div><b>4</b>How to solve it (recipe)</div></div>' +
    '<p>After that come <b>all ' + st.qs + ' past-paper questions</b> (MU IT Sem-IV, May 2022 – Dec 2025) on those <b>' + st.concepts + ' concepts</b>. Each one has what it is really asking, the boxed answer and the full step-by-step solution. Every answer comes from the site\'s calculators and was double-checked independently (sympy / scipy). Questions with a problem in the printed paper are flagged.</p>' +
    (print ? '<p class="mini">Online version with calculators: vivekpawar2904.github.io/em4-simulator/#cheat</p>' : '<div class="row"><a class="btn fill" href="' + CH.PDF + '" download>⬇ Download the PDF</a> <a class="btn" href="cheatsheet.html" target="_blank" rel="noopener">Print view</a></div>') +
    '<div class="fy-toc">' + Object.keys(MODS).map(k => '<div class="fy-tocm fy-' + k + '"><b>M' + k.slice(1) + ' · ' + MODS[k] + '</b>' + PY.mods[k].concepts.filter(c => c.qs.length).map(c => '<a href="#fy-' + k + '-' + c.key + '">' + esc(c.title) + ' <span class="mini">(' + c.qs.length + ')</span></a>').join('') + '</div>').join('') + '</div>' + (print || !window.VIZ ? '' : '<div class="fy-vizlist" id="fy-visuals"><b>Visuals (' + Object.keys(VIZ.specs).length + '): see each concept move</b>' + Object.keys(MODS).map(k => '<div><span class="chip pap fy-' + k + '">M' + k.slice(1) + '</span> ' + PY.mods[k].concepts.filter(c => c.qs.length && VIZ.specs[k + "." + c.key]).map(c => '<a href="#viz-' + k + '-' + c.key + '">' + esc(VIZ.specs[k + "." + c.key].title) + '</a>').join(' · ') + '</div>').join('') + '</div>') + '</article>';
  Object.keys(MODS).forEach(k => {
    const m = PY.mods[k];
    h += '<div class="fy-band fy-' + k + '" id="fy-' + k + '"><span>Module ' + k.slice(1) + '</span>' + esc(MODS[k]) + ' <small>' + PY.total(k) + ' PYQs</small></div>';
    m.concepts.forEach((c, i) => { h += conceptHTML(k, c, i, print); });
  });
  const none = []; Object.keys(PY.mods).forEach(k => PY.mods[k].concepts.forEach(c => { if (!c.qs.length) none.push('M' + k.slice(1) + ': ' + esc(c.title)); }));
  h += '<article class="card" id="fy-gaps"><h2>Not asked in May 2022 – Dec 2025</h2><p class="mini">These syllabus topics have not appeared in the 8 papers, so they have no Feynman card here (their simple explanations are still in each module tab): ' + none.join(' · ') + '. The May 2026 paper was not available.</p></article>';
  return '<div class="fy">' + h + '</div>';
};
/* lazily fill a solution when its <details> is opened (keeps the tab fast) */
CH.bind = function (root) {
  if (window.VIZ) VIZ.mount(root);
  root.querySelectorAll('details.fy-sol').forEach(d => d.addEventListener('toggle', () => {
    const b = d.querySelector('.fy-solbody'); if (!d.open || b.dataset.done) return;
    const [k, key, qi] = b.dataset.q.split('|'); const c = PY.mods[k].concepts.find(x => x.key === key);
    b.innerHTML = solHTML(c.qs[+qi], true); b.dataset.done = 1;
    if (window.UI && UI.math) UI.math(b); else if (window.renderMathInElement) renderMathInElement(b, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false });
  }));
};
CH.guideCard = function () {
  const st = CH.stats();
  return '<article class="card fy-guide" id="fy-guide"><h2><span class="num">★</span>New: Feynman cheat sheet</h2><p>Every concept that was asked in the past papers, explained like you\'re 12 with a real-life example and a solving recipe, plus <b>all ' + st.qs + ' PYQs solved step by step</b> with boxed answers (' + st.concepts + ' concepts, all 6 modules). Each concept also has an interactive visual.</p><div class="row"><button type="button" class="btn fill" data-go="fy-visuals">🎬 See the visuals (26)</button> <button type="button" class="btn" data-go="fy-top">Open the cheat sheet</button> <a class="btn" href="' + CH.PDF + '" download>⬇ PDF</a></div></article>';
};
})();
