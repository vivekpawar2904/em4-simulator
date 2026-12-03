/* Module 1 — Matrices */
(function () {
'use strict';
const T = UI.T, E = EM4, M = E.M;
window.TABS = window.TABS || {};
const L = T`\lambda`;
TABS.m1 = function () {
  let h = UI.subnav([['c11', '1.0 Concepts'], ['m1-eig', '1.1 Eigen & diagonalise'], ['m1-ch', '1.2 Cayley–Hamilton'], ['m1-rel', '1.3 Eigenvalues of A⁻¹, A², adj A…'], ['m1-fn', '1.4 Function of a matrix'], ['M1prac', 'Practice']]);
  h += UI.concept('1.0', 'Matrices in plain words <span class="chip lec">Module 1 · 6 hrs · CO1</span>', T`
<div class="grid2"><div>
<div class="box feyn"><b>Big idea.</b> Most vectors change direction when you multiply them by A. An <b>eigenvector</b> X is a special direction that A only stretches: \(AX = \lambda X\). The stretch factor \(\lambda\) is the <b>eigenvalue</b>. Think of a cricket bat pressing a ball along the bat's own axis — the ball stays on that line, it just moves further.</div>
<div class="box formula">Characteristic equation: \(|A - \lambda I| = 0\)<br>2×2: \(\lambda^2 - S_1\lambda + S_2 = 0\)<br>3×3: \(\lambda^3 - S_1\lambda^2 + S_2\lambda - S_3 = 0\)<br>\(S_1\) = trace, \(S_2\) = sum of minors of diagonal elements, \(S_3 = |A|\)</div>
<div class="box tip"><b>Properties (no proof needed):</b> sum of eigenvalues = trace; product = |A|; eigenvalues of \(A^{-1}\) are \(1/\lambda\), of \(A^k\) are \(\lambda^k\), of \(kA\) are \(k\lambda\), of adj A are \(|A|/\lambda\); \(A\) and \(A^T\) have the same eigenvalues; triangular/diagonal matrix → eigenvalues are the diagonal entries; for any polynomial, eigenvalues of \(p(A)\) are \(p(\lambda)\).</div>
</div><div>
<div class="box formula"><b>Cayley–Hamilton:</b> every square matrix satisfies its own characteristic equation. For 3×3: \(A^3 - S_1A^2 + S_2A - S_3I = 0\) ⇒ \(A^{-1} = \dfrac{1}{S_3}(A^2 - S_1A + S_2I)\).<br>To reduce a high power polynomial: divide it by the characteristic polynomial and keep only the remainder.</div>
<div class="box formula"><b>Similarity / diagonalisation:</b> \(B = P^{-1}AP\) is similar to A (same eigenvalues). A is diagonalisable ⇔ it has n independent eigenvectors ⇔ for every eigenvalue <b>AM = GM</b> (algebraic multiplicity = number of independent eigenvectors \(= n - \text{rank}(A - \lambda I)\)). Then \(M^{-1}AM = D\) with M = modal matrix of eigenvectors.</div>
<div class="box note"><b>Self-learning:</b> derogatory matrix — its minimal polynomial has lower degree than n (e.g. repeated eigenvalue but still diagonalisable); functions of a square matrix — for 2×2, \(f(A) = \alpha_1A + \alpha_0I\) with \(f(\lambda_i) = \alpha_1\lambda_i + \alpha_0\).</div>
<div class="box tip"><b>Exam memory hook — "T-M-D":</b> <b>T</b>race, <b>M</b>inors, <b>D</b>eterminant give \(S_1, S_2, S_3\). Always check \(\sum\lambda = S_1\) and \(\prod\lambda = |A|\) before writing eigenvectors.</div>
</div></div>`);
  h += UI.calc({
    id: 'm1-eig', num: '1.1', title: 'Eigenvalues, eigenvectors and diagonalisation', chip: 'asked in every paper',
    intro: 'Enter a 2×2 or 3×3 matrix, one row per line (fractions like 1/2 allowed).',
    fields: UI.field('Matrix A', 'A', '-9 4 4\n-8 3 4\n-16 8 7', { type: 'textarea', wide: true }),
    examples: [{ label: 'Dec 2022 (4 6 6)', v: { A: '4 6 6\n1 3 2\n-1 -5 -2' } }, { label: 'May 2022 (−2 2 −3)', v: { A: '-2 2 -3\n2 1 -6\n-1 -2 0' } }, { label: 'Symmetric 6 −2 2', v: { A: '6 -2 2\n-2 3 -1\n2 -1 3' } }, { label: '2×2', v: { A: '1 2\n3 2' } }],
    solve(f) {
      const A = M.parse(f.A.value), r = E.m1.eigen(A);
      let ans = 'Eigenvalues: \\(' + r.roots.map(x => x.tex).join(',\\; ') + '\\)';
      if (r.allRational) {
        ans += '<br>Eigenvectors: ' + r.groups.map(g => '\\(\\lambda = ' + g.q.tex() + '\\): ' + g.vecs.map(v => '\\((' + v.map(x => x.tex()).join(', ') + ')^T\\)').join(', ')).join('; ');
        ans += '<br>' + (r.diagonalizable ? '<b class="ok">Diagonalisable</b> — \\(M = ' + M.tex(r.P) + ',\\; D = ' + M.tex(r.D) + '\\)' : '<b class="bad">Not diagonalisable</b>');
        if (r.minpoly) ans += '<br>Minimal polynomial: \\(' + r.minpoly.tex + '\\) → ' + (r.minpoly.derogatory ? '<b>derogatory</b> (degree ' + r.minpoly.deg + ' &lt; ' + A.length + ')' : 'non-derogatory');
      }
      return { answer: ans, steps: r.steps };
    }
  });
  h += UI.calc({
    id: 'm1-ch', num: '1.2', title: 'Cayley–Hamilton: verify, find A⁻¹, reduce a polynomial', chip: 'very frequent',
    intro: 'Optional polynomial: coefficients from the highest power down to the constant (the constant multiplies I). Example: A⁶ − 6A⁵ + 9A⁴ + 4A³ − 12A² + 2A − I → <code>1 -6 9 4 -12 2 -1</code>.',
    fields: UI.field('Matrix A', 'A', '1 2 0\n2 -1 0\n0 0 -1', { type: 'textarea' }) + UI.field('Polynomial in A (optional)', 'p', '', { ph: 'e.g. 1 -6 9 4 -12 2 -1', hint: 'leave empty to just verify + find A⁻¹' }),
    examples: [{ label: 'May 2025 reduce A⁶…', v: { A: '3 10 5\n-2 -3 -4\n3 5 7', p: '1 -6 9 4 -12 2 -1' } }, { label: 'Dec 2024 (2 1 1)', v: { A: '2 1 1\n0 1 0\n1 1 2', p: '' } }, { label: '2×2: A⁵', v: { A: '1 2\n2 1', p: '1 0 0 0 0 0' } }],
    solve(f) {
      const A = M.parse(f.A.value), r = E.m1.cayley(A);
      let ans = (r.verified ? 'Cayley–Hamilton theorem <b>verified</b>. ' : '') + (r.inv ? '\\(A^{-1} = ' + M.tex(r.inv) + '\\)' : '|A| = 0 → no inverse');
      let steps = r.steps;
      const ps = f.p.value.trim();
      if (ps) { const red = E.m1.reduce(A, ps.split(/[\s,]+/)); ans += '<br>Given polynomial \\(= ' + E.P.tex(red.r, 'A') + '\\) (with the constant times I) \\(= ' + M.tex(red.val) + '\\)'; steps = steps.concat(['<b>Reducing the polynomial:</b>']).concat(red.steps.slice(-4)); }
      return { answer: ans, steps };
    }
  });
  h += UI.calc({
    id: 'm1-rel', num: '1.3', title: 'Eigenvalues of A⁻¹, A², A³, adj A and of a polynomial p(A)', chip: 'Q1 favourite (5 marks)',
    intro: 'Uses the properties — no need to find the new matrix. The expression may include A⁻¹ (write A^-1).',
    fields: UI.field('Matrix A', 'A', '-1 2 3\n0 3 5\n0 0 -2', { type: 'textarea' }) + UI.field('p(A) (optional)', 'p', 'A^3 + 5A + 8I', { hint: 'type it like A^3 + 5A + 8I or 4A^-1 + A^3 + I, or as coefficients 1 0 5 8' }),
    examples: [{ label: 'May 2024: A³+5A+8I', v: { A: '-1 2 3\n0 3 5\n0 0 -2', p: 'A^3 + 5A + 8I' } }, { label: 'May 2022 MCQ: adj A', v: { A: '2 0 -1\n0 2 0\n-1 0 2', p: '' } }],
    solve(f) {
      const A = M.parse(f.A.value), ps = f.p.value.trim(), r = E.m1.related(A, ps ? (/[AI]/i.test(ps) ? ps.toUpperCase() : ps.split(/[\s,]+/)) : null);
      if (!r.rows) throw new Error('eigenvalues are not rational — properties table skipped');
      const tbl = '<div class="tblwrap"><table><tr><th>Matrix</th><th>Eigenvalues</th></tr>' + r.rows.map(([n, v]) => '<tr><td>' + n + '</td><td>\\(' + v.map(x => x.tex()).join(',\\; ') + '\\)</td></tr>').join('') + '</table></div>';
      return { answer: 'Eigenvalues of A: \\(' + r.rows[0][1].map(x => x.tex()).join(', ') + '\\)', pre: tbl, steps: r.e.cp.steps.concat(['If \\(AX = \\lambda X\\) then \\(A^kX = \\lambda^kX\\), \\(A^{-1}X = \\tfrac{1}{\\lambda}X\\) and \\(p(A)X = p(\\lambda)X\\); adj \\(A = |A|A^{-1}\\) so its eigenvalues are \\(|A|/\\lambda\\).']) };
    }
  });
  h += UI.calc({
    id: 'm1-fn', num: '1.4', title: 'Function of a 2×2 matrix (eᴬ, Aⁿ, sin A, cos A)', chip: 'self-learning', chipClass: 'demo',
    fields: UI.field('2×2 matrix A', 'A', '3 1\n1 3', { type: 'textarea' }) + UI.field('Function', 'fn', 'exp', { type: 'select', options: [['exp', 'e^A'], ['pow', 'A^n'], ['sin', 'sin A'], ['cos', 'cos A']] }) + UI.field('n (for Aⁿ)', 'n', '50'),
    examples: [{ label: 'e^A for [[3,1],[1,3]]', v: { A: '3 1\n1 3', fn: 'exp' } }, { label: 'A^50 for [[1,2],[2,1]]', v: { A: '1 2\n2 1', fn: 'pow', n: '50' } }],
    solve(f) { const A = M.parse(f.A.value); const r = E.m1.func2(A, f.fn.value, parseInt(f.n.value, 10) || 2); return { answer: 'f(A) = \\(\\alpha_1A + \\alpha_0I\\) with \\(\\alpha_1 = ' + E.fmt(r.a1, 6) + ',\\ \\alpha_0 = ' + E.fmt(r.a0, 6) + '\\)', steps: r.steps }; }
  });
  h += UI.practice('M1', [
    { q: T`Find the eigenvalues and eigenvectors of \(A = \begin{bmatrix}-2&2&-3\\2&1&-6\\-1&-2&0\end{bmatrix}\).`, src: 'May 2022 Q2A, Dec 2024 Q2a, Dec 2025 Q2a', a: T`\(\lambda = 5, -3, -3\). For \(\lambda = 5\): \(X = (1, 2, -1)^T\). For \(\lambda = -3\): two independent vectors \((2,-1,0)^T, (3,0,1)^T\) — so this matrix is diagonalisable even with a repeated root.`, load: { id: 'm1-eig', v: { A: '-2 2 -3\n2 1 -6\n-1 -2 0' } } },
    { q: T`Show that \(A = \begin{bmatrix}-9&4&4\\-8&3&4\\-16&8&7\end{bmatrix}\) is diagonalisable; find M and D.`, src: 'May 2023, May 2024, May 2025', a: T`\(\lambda = -1, -1, 3\); for \(\lambda=-1\) rank of \(A+I\) is 1 so GM = 2 = AM → diagonalisable. \(M = \begin{bmatrix}1&1&1\\2&0&1\\0&2&2\end{bmatrix}\), \(D = \text{diag}(-1,-1,3)\).`, load: { id: 'm1-eig', v: { A: '-9 4 4\n-8 3 4\n-16 8 7' } } },
    { q: T`If \(A = \begin{bmatrix}-1&2&3\\0&3&5\\0&0&-2\end{bmatrix}\), find the eigenvalues of \(A^3 + 5A + 8I\).`, src: 'May 2024 Q1a', a: T`Triangular → \(\lambda = -1, 3, -2\). \(p(\lambda) = \lambda^3 + 5\lambda + 8\): \(p(-1) = 2,\ p(3) = 50,\ p(-2) = -10\).`, load: { id: 'm1-rel', v: { A: '-1 2 3\n0 3 5\n0 0 -2', p: 'A^3 + 5A + 8I' } } },
    { q: T`Verify Cayley–Hamilton for \(A = \begin{bmatrix}3&10&5\\-2&-3&-4\\3&5&7\end{bmatrix}\) and find \(A^6 - 6A^5 + 9A^4 + 4A^3 - 12A^2 + 2A - I\).`, src: 'May 2025 Q4a', a: T`Char. eq. \(\lambda^3 - 7\lambda^2 + 16\lambda - 12 = 0\) (\(\lambda = 2, 2, 3\)). The polynomial leaves remainder \(2\lambda - 1\), so the answer is \(2A - I = \begin{bmatrix}5&20&10\\-4&-7&-8\\6&10&13\end{bmatrix}\).`, load: { id: 'm1-ch', v: { A: '3 10 5\n-2 -3 -4\n3 5 7', p: '1 -6 9 4 -12 2 -1' } } },
    { q: T`Is \(A = \begin{bmatrix}4&6&6\\1&3&2\\-1&-5&-2\end{bmatrix}\) diagonalisable?`, src: 'Dec 2022 Q5b, Dec 2023 Q6a', a: T`\(\lambda = 1, 2, 2\). \(\lambda = 1\): \(X = (4, 1, -3)^T\). \(\lambda = 2\): rank\((A - 2I) = 2\), so only one eigenvector \((3, 1, -2)^T\). GM = 1 &lt; AM = 2 → <b>not diagonalisable</b>.`, load: { id: 'm1-eig', v: { A: '4 6 6\n1 3 2\n-1 -5 -2' } } }
  ]);
  return h;
};
})();
