/* EM-4 Simulator — UI helpers */
(function () {
'use strict';
const UI = window.UI = {};
const T = String.raw; UI.T = T;
UI.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
UI.math = function (el) {
  if (window.renderMathInElement) {
    try { window.renderMathInElement(el, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false, strict: 'ignore' }); } catch (e) { console.warn(e); }
  } else { UI.pending.push(el); }
};
UI.pending = [];
window.addEventListener('load', () => { const p = UI.pending.splice(0); if (window.renderMathInElement) p.forEach(UI.math); });

UI.field = function (label, name, value, o) {
  o = o || {}; const v = UI.esc(value == null ? '' : value);
  let inp;
  if (o.type === 'textarea') inp = '<textarea name="' + name + '" rows="' + (o.rows || 3) + '" spellcheck="false">' + v + '</textarea>';
  else if (o.type === 'select') inp = '<select name="' + name + '">' + o.options.map(op => { const [val, lab] = Array.isArray(op) ? op : [op, op]; return '<option value="' + UI.esc(val) + '"' + (String(val) === String(value) ? ' selected' : '') + '>' + lab + '</option>'; }).join('') + '</select>';
  else inp = '<input type="text" name="' + name + '" value="' + v + '" spellcheck="false" autocomplete="off"' + (o.ph ? ' placeholder="' + UI.esc(o.ph) + '"' : '') + '>';
  return '<label class="f' + (o.wide ? ' wide' : '') + '"' + (o.show ? ' data-show="' + o.show + '"' : '') + '>' + label + inp + (o.hint ? '<span class="mini">' + o.hint + '</span>' : '') + '</label>';
};

UI.calcs = {};
/* o: {id, num, title, chip, intro, fields, solve(form) -> {answer, steps, extra}, examples:[{label, v:{}}], onChange(form)} */
UI.calc = function (o) {
  UI.calcs[o.id] = o;
  const ex = (o.examples || []).map((e, i) => '<button type="button" class="btn sm lec" data-ex="' + i + '">' + e.label + '</button>').join(' ');
  return '<article class="card" id="' + o.id + '"><h2><span class="num">' + o.num + '</span>' + o.title + (o.chip ? ' <span class="chip ' + (o.chipClass || 'lec') + '">' + o.chip + '</span>' : '') + '</h2>' + (o.intro ? '<div class="mini">' + o.intro + '</div>' : '') +
    '<form class="calc" data-calc="' + o.id + '" autocomplete="off"><div class="fgrid">' + o.fields + '</div>' +
    '<div class="row"><button class="btn fill" type="submit">Solve step by step</button>' + (ex ? '<span class="ex">Load an example:</span>' + ex : '') + '</div></form><div class="res"></div></article>';
};
UI.runCalc = function (id) {
  const o = UI.calcs[id], card = document.getElementById(id), form = card.querySelector('form'), out = card.querySelector('.res');
  try {
    const r = o.solve(form.elements, form);
    out.innerHTML = (r.answer ? '<div class="ans">' + r.answer + '</div>' : '') + (r.pre || '') + (r.steps && r.steps.length ? '<b>Working (MU style):</b><ol class="steps">' + r.steps.map(s => '<li>' + s + '</li>').join('') + '</ol>' : '') + (r.extra || '');
  } catch (e) { console.error(e); out.innerHTML = '<div class="err">⚠ ' + UI.esc(e.message || e) + '</div>'; }
  UI.math(out);
};
UI.setValues = function (id, v) {
  const form = document.getElementById(id).querySelector('form');
  Object.keys(v).forEach(k => { const el = form.elements[k]; if (el) el.value = v[k]; });
  const o = UI.calcs[id]; if (o.onChange) o.onChange(form.elements, form);
  // second pass for dependent selects (e.g. ROC list rebuilt by onChange)
  Object.keys(v).forEach(k => { const el = form.elements[k]; if (el && el.tagName === 'SELECT') el.value = v[k]; });
};
UI.bind = function (root) {
  root.querySelectorAll('form.calc').forEach(form => {
    const id = form.dataset.calc, o = UI.calcs[id];
    form.addEventListener('submit', e => { e.preventDefault(); UI.runCalc(id); });
    form.querySelectorAll('[data-ex]').forEach(b => b.addEventListener('click', () => { UI.setValues(id, o.examples[+b.dataset.ex].v); UI.runCalc(id); }));
    if (o.onChange) { form.addEventListener('change', () => o.onChange(form.elements, form)); form.addEventListener('input', ev => { if (ev.target.tagName !== 'SELECT') o.onChange(form.elements, form, ev); }); o.onChange(form.elements, form); }
  });
  root.querySelectorAll('[data-go]').forEach(gb => gb.addEventListener('click', () => {
    const id = gb.dataset.go, c = document.getElementById(id); if (!c) return;
    const t = c.closest('.tab');
    if (t && !t.classList.contains('active')) {
      const tab = t.id.replace('tab-', '');
      const b = document.querySelector(id === 'fy-visuals' ? '.tab-btn[data-scroll="fy-visuals"]' : '.tab-btn[data-tab="' + tab + '"]:not([data-scroll])') || document.querySelector('.tab-btn[data-tab="' + tab + '"]');
      if (b) b.click();
    }
    history.replaceState(null, '', '#' + id);
    document.querySelectorAll('.tab-btn').forEach(b => {
      const vizOn = id === 'fy-visuals';
      b.classList.toggle('active', b.dataset.scroll ? vizOn : (t && b.dataset.tab === t.id.replace('tab-', '') && !vizOn));
    });
    setTimeout(() => c.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  }));
  root.querySelectorAll('.prac').forEach(p => {
    const sb = p.querySelector('[data-show]'); if (sb) sb.addEventListener('click', () => { p.classList.toggle('open'); sb.textContent = p.classList.contains('open') ? 'Hide answer' : 'Show answer'; });
    p.querySelectorAll('[data-load]').forEach(lb => lb.addEventListener('click', () => { const d = JSON.parse(lb.dataset.load); UI.setValues(d.id, d.v); UI.runCalc(d.id); const c = document.getElementById(d.id), t = c.closest('.tab'); if (t && !t.classList.contains('active')) { const b = document.querySelector('.tab-btn[data-tab="' + t.id.replace('tab-', '') + '"]'); if (b) b.click(); } c.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
  });
};
/* toggle visibility of fields with data-show="name=value|value2" */
UI.showIf = function (form) {
  form.querySelectorAll('[data-show]').forEach(l => { const [n, vals] = l.dataset.show.split('='); const cur = form.elements[n] && form.elements[n].value; l.style.display = vals.split('|').indexOf(cur) >= 0 ? '' : 'none'; });
};
/* practice block: items [{q, a, src, load:{id, v}}] */
UI.practice = function (num, items) {
  return '<article class="card" id="' + num.replace(/\W/g, '') + 'prac"><h2><span class="num">' + num + '</span>Try a question (from past MU papers)</h2><div class="mini">Solve it on paper first, then press <b>Show answer</b>. <b>Solve in calculator</b> loads it into the calculator above with every step.</div>' +
    items.map((it, i) => '<div class="prac"><div class="qn">Q' + (i + 1) + '. ' + it.q + (it.src ? ' <span class="chip mse">' + it.src + '</span>' : '') + '</div><div class="row"><button type="button" class="btn sm" data-show>Show answer</button>' + (it.load ? '<button type="button" class="btn sm lec" data-load=\'' + JSON.stringify(it.load).replace(/'/g, '&#39;') + '\'>Solve in calculator</button>' : '') + '</div><div class="a box good">' + it.a + '</div></div>').join('') + '</article>';
};
UI.concept = (num, title, html) => '<article class="card" id="c' + num.replace(/\W/g, '') + '"><h2><span class="num">' + num + '</span>' + title + '</h2>' + html + '</article>';
UI.subnav = links => '<nav class="subnav">' + links.map(([h, t]) => '<a href="#' + h + '">' + t + '</a>').join('') + '</nav>';
UI.nums = s => String(s).split(/[\s,;]+/).filter(Boolean).map(x => { const v = EM4.evalReal(x); if (!isFinite(v)) throw new Error('not a number: ' + x); return v; });
UI.num = s => { s = String(s == null ? '' : s).trim(); if (!s) throw new Error('fill in every field'); return EM4.evalReal(s); };
UI.mtx = A => '\\(' + EM4.M.tex(A) + '\\)';
})();
