/* EM-4 Simulator — renders the PYQ map and the "explained simply" concept cards into each module tab */
(function () {
'use strict';
const PY = window.PYQ; if (!PY) return;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const order = Object.keys(PY.papers);
// repeat counts across all modules (same problem asked again)
PY.repCount = {};
Object.values(PY.mods).forEach(m => m.concepts.forEach(c => c.qs.forEach(x => { if (x.rep) PY.repCount[x.rep] = (PY.repCount[x.rep] || 0) + 1; })));
PY.stats = function (c) {
  const papers = new Set(c.qs.map(x => x.p)); const marks = c.qs.map(x => x.m);
  const freq = {}; marks.forEach(m => { freq[m] = (freq[m] || 0) + 1; });
  const mode = marks.length ? +Object.keys(freq).sort((a, b) => freq[b] - freq[a] || b - a)[0] : 0;
  const mn = Math.min(...marks), mx = Math.max(...marks);
  const n = papers.size;
  const pr = n >= 6 ? ['Must do', 'pred'] : n >= 4 ? ['High', 'demo'] : n >= 2 ? ['Medium', 'lec'] : n === 1 ? ['Low', 'mse'] : ['Not asked yet', 'none'];
  return { times: c.qs.length, papers: n, marks: marks.length ? (mn === mx ? String(mode) : mode + ' (' + mn + '–' + mx + ')') : '—', pr };
};
const modNum = k => k.replace('m', '');
const letter = i => String.fromCharCode(97 + i);
const btn = (ld) => {
  if (ld.go) return '<button type="button" class="btn sm" data-go="' + esc(ld.go) + '">' + esc(ld.label || 'Open') + '</button>';
  return '<button type="button" class="btn sm lec" data-load=\'' + JSON.stringify({ id: ld.id, v: ld.v }).replace(/'/g, '&#39;').replace(/</g, '\\u003c') + '\'>▶ ' + esc(ld.label || 'Open in calculator') + '</button>';
};
PY.render = function (k) {
  const m = PY.mods[k]; if (!m) return '';
  const n = modNum(k);
  let total = 0, h = '';
  // map table
  const rows = m.concepts.map((c, i) => { const s = PY.stats(c); total += s.times; return '<tr><td><a href="#rl-' + k + '-' + c.key + '">' + n + '.' + letter(i) + ' ' + esc(c.title) + '</a>' + (c.self ? ' <span class="chip demo">self-learning</span>' : '') + '</td><td class="c">' + s.times + '</td><td class="c">' + s.papers + ' / 8</td><td class="c">' + s.marks + '</td><td><span class="chip pr-' + s.pr[1] + '">' + s.pr[0] + '</span></td></tr>'; }).join('');
  const reps = {}; m.concepts.forEach(c => c.qs.forEach(x => { if (x.rep && PY.repCount[x.rep] > 1) reps[x.rep] = reps[x.rep] || x; }));
  h += '<article class="card pyqmap" id="pyqmap-' + k + '"><h2><span class="num">PYQ</span>PYQ map — Module ' + n + ' (' + esc(m.name) + ')</h2>' +
    '<div class="mini">From the 8 MU IT Sem-IV papers May 2022 – Dec 2025 (May 2026 was not available). "Times asked" counts every question, including repeats and the 2-mark MCQs of the May 2022 online paper. Priority is based on how many of the 8 papers asked it: 6+ Must do, 4–5 High, 2–3 Medium, 1 Low.</div>' +
    '<div class="tblwrap"><table class="pyqt"><tr><th>Concept</th><th>Times asked</th><th>Papers</th><th>Typical marks</th><th>Priority</th></tr>' + rows +
    '<tr class="tot"><td><b>Total for Module ' + n + '</b></td><td class="c"><b>' + total + '</b></td><td colspan="3"></td></tr></table></div>' +
    (Object.keys(reps).length ? '<div class="box note"><b>Repeated questions in this module:</b> ' + Object.keys(reps).map(r => { const all = []; Object.values(PY.mods).forEach(mm => mm.concepts.forEach(c => c.qs.forEach(x => { if (x.rep === r) all.push(PY.papers[x.p] + ' ' + x.n); }))); return '<span class="chip rep">' + PY.repCount[r] + '×</span> ' + all.join(', '); }).join('; ') + '</div>' : '') +
    '</article>';
  // concept cards
  m.concepts.forEach((c, i) => {
    const s = PY.stats(c);
    const sorted = c.qs.slice().sort((a, b) => order.indexOf(a.p) - order.indexOf(b.p));
    const list = sorted.length ? sorted.map(x => {
      const rc = x.rep ? PY.repCount[x.rep] : 0;
      return '<div class="prac pyq"><div class="qn"><span class="chip mse">' + PY.papers[x.p] + '</span> <b>' + esc(x.n) + '</b> <span class="mk">' + x.m + ' marks</span>' + (rc > 1 ? ' <span class="chip rep" title="The same problem appears ' + rc + ' times in May 2022 – Dec 2025">Repeated ' + rc + '×</span>' : '') + '<div class="qt">' + x.t + '</div></div>' +
        (x.note ? '<div class="mini">' + x.note + '</div>' : '') +
        '<div class="row">' + (x.loads || []).map(btn).join(' ') + '</div></div>';
    }).join('') : '<div class="box note">' + (c.note || 'Not asked in May 2022 – Dec 2025.') + '</div>';
    h += '<article class="card rl" id="rl-' + k + '-' + c.key + '"><h2><span class="num">' + n + '.' + letter(i) + '</span>' + esc(c.title) + (c.self ? ' <span class="chip demo">self-learning</span>' : '') + ' <span class="chip pr-' + s.pr[1] + '">' + s.pr[0] + '</span></h2>' +
      '<div class="grid2"><div class="box feyn"><b>In simple words.</b> ' + c.simple + '</div>' +
      '<div class="box tip"><b>Real-life example.</b> ' + c.real + '<div class="ind"><b>Used in industry:</b> ' + c.industry + '</div></div></div>' +
      '<details class="pyqd"' + (sorted.length ? ' open' : '') + '><summary>Asked in PYQs: <b>' + s.times + '</b> time' + (s.times === 1 ? '' : 's') + ' in ' + s.papers + ' of 8 papers' + (sorted.length ? ' · typical ' + s.marks + ' marks' : '') + '</summary>' + (sorted.length && c.note ? '<div class="mini">' + c.note + '</div>' : '') + list + '</details>' +
      '<div class="row"><button type="button" class="btn sm" data-go="' + c.calc + '">Open the calculator for this concept</button></div></article>';
  });
  return '<div class="prac-host">' + h + '</div>';
};
PY.total = k => PY.mods[k].concepts.reduce((s, c) => s + c.qs.length, 0);
/* insert into a module tab right after its sub-navigation */
PY.inject = function (k, html) {
  if (!PY.mods[k]) return html;
  const links = '<a href="#pyqmap-' + k + '">PYQ map</a><a href="#rl-' + k + '-' + PY.mods[k].concepts[0].key + '">Explained simply + PYQs</a>';
  const i = html.indexOf('</nav>');
  if (i < 0) return PY.render(k) + html;
  return html.slice(0, i) + links + '</nav>' + PY.render(k) + html.slice(i + 6);
};
/* small overview for the guide tab */
PY.overview = function () {
  const rows = Object.keys(PY.mods).map(k => { const m = PY.mods[k]; const top = m.concepts.slice().sort((a, b) => PY.stats(b).papers - PY.stats(a).papers || b.qs.length - a.qs.length)[0]; return '<tr><td><a href="#pyqmap-' + k + '">Module ' + modNum(k) + ' · ' + esc(m.name) + '</a></td><td class="c">' + PY.total(k) + '</td><td>' + esc(top.title) + ' (' + PY.stats(top).papers + '/8 papers)</td></tr>'; }).join('');
  const all = Object.keys(PY.mods).reduce((s, k) => s + PY.total(k), 0);
  return '<article class="card pyqmap" id="pyq-overview"><h2><span class="num">PYQ</span>Past-paper map: every question from May 2022 – Dec 2025</h2><div class="mini">Each module tab now starts with a PYQ map, and every concept has an "In simple words" explanation, a real-life example and its past-paper questions. Each question has a button that loads it into the calculator.</div><div class="tblwrap"><table class="pyqt"><tr><th>Module</th><th>PYQs mapped</th><th>Most-asked concept</th></tr>' + rows + '<tr class="tot"><td><b>Total</b></td><td class="c"><b>' + all + '</b></td><td></td></tr></table></div></article>';
};
})();
