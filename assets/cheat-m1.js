/* Feynman cheat sheet — Module 1 text (idea, simple explanation, analogy, recipe; per-question angles and exam answers) */
(function () {
'use strict';
const T = String.raw;
const CH = window.CHEAT = window.CHEAT || { C: {}, A: {}, F: {}, S: {} };
Object.assign(CH.C, {
'm1.eig': {
  idea: T`An eigenvector is a direction that a matrix only stretches (never turns); the eigenvalue is the stretch factor.`,
  feyn: T`Think of a matrix as a machine that pushes every arrow somewhere new. Most arrows get turned. A few special arrows come out pointing the same way, just longer, shorter or flipped. Those are eigenvectors, and "how much longer" is the eigenvalue \(\lambda\). So \(AX = \lambda X\).`,
  ex: T`<b>Spinning a basketball on your finger.</b> Every point on the ball moves, except the points on the axis through your finger. That axis is the eigenvector of the rotation, with eigenvalue 1 (it doesn't change at all). Google's PageRank and the vibration modes of a bridge are the same idea.`,
  recipe: [T`Write the characteristic equation \(\lambda^3 - S_1\lambda^2 + S_2\lambda - |A| = 0\), where \(S_1\) = sum of the diagonal (trace), \(S_2\) = sum of the minors of the diagonal elements, and \(|A|\) = determinant.`, T`Solve it: try small integers (±1, ±2, ±3…) as roots, then factor out a quadratic.`, T`For each \(\lambda\), write \((A - \lambda I)X = 0\) and solve it (cross-multiply two rows, or set a free variable = 1).`, T`Check: the eigenvalues add up to the trace, and multiply to \(|A|\).`],
  trap: T`A repeated \(\lambda\) can give 2 eigenvectors or only 1. Count the free variables: number of eigenvectors = 3 − rank\((A - \lambda I)\).` },
'm1.pA': {
  idea: T`Whatever you do to the matrix, you do to its eigenvalues: if \(A\) has eigenvalue \(\lambda\), then \(p(A)\) has eigenvalue \(p(\lambda)\).`,
  feyn: T`An eigenvector is only stretched by \(\lambda\). Apply \(A\) twice and it is stretched \(\lambda^2\) times; apply \(A^{-1}\) (undo) and it is shrunk by \(1/\lambda\). So you never need to build \(A^3 + 5A + 8I\): find the eigenvalues of \(A\) once and push each one through the same formula.`,
  ex: T`<b>Gym progression.</b> If one week of training makes you 1.1× stronger, three weeks make you \(1.1^3\) times stronger, and skipping a week (the inverse) takes you back by \(1/1.1\). Same "stretch factor" pushed through the same plan.`,
  recipe: [T`Find the eigenvalues of \(A\). For a triangular matrix they are just the diagonal entries.`, T`Replace \(A\) by \(\lambda\) and \(I\) by 1 in the given expression, e.g. \(A^3 + 5A + 8I \to \lambda^3 + 5\lambda + 8\).`, T`Use \(A^{-1} \to 1/\lambda\), \(\text{adj}A \to |A|/\lambda\), \(A^T \to \lambda\), \(kA \to k\lambda\).`, T`Plug in each \(\lambda\). Sum of eigenvalues = trace; product = \(|A|\).`],
  trap: T`\(A^{-1}\) and adj A only exist when \(|A| \ne 0\) (no zero eigenvalue).` },
'm1.ch': {
  idea: T`Every square matrix satisfies its own characteristic equation: if \(\lambda^3 + a\lambda^2 + b\lambda + c = 0\), then \(A^3 + aA^2 + bA + cI = 0\).`,
  feyn: T`The characteristic equation is a "rule" the eigenvalues obey. Cayley–Hamilton says the whole matrix obeys the very same rule. That gives a shortcut: any high power such as \(A^4\) or \(A^6\) can be rewritten using only \(A^2\), \(A\) and \(I\), and \(A^{-1}\) falls out by dividing the rule by \(A\).`,
  ex: T`<b>Phone keypad patterns.</b> If a pattern repeats every 3 steps, step 100 is the same as step 1: you don't walk all 100 steps. Cayley–Hamilton is the "repeat rule" for powers of a matrix, so \(A^6\) folds back to \(A^2, A, I\).`,
  recipe: [T`Find the characteristic equation \(\lambda^3 - S_1\lambda^2 + S_2\lambda - |A| = 0\).`, T`Write the same equation with \(A\): \(A^3 - S_1A^2 + S_2A - |A|I = 0\). Compute \(A^2\) and \(A^3\) and show the left side is the zero matrix (verification).`, T`For \(A^{-1}\): multiply the equation by \(A^{-1}\) and solve, e.g. \(A^{-1} = \frac{1}{|A|}(A^2 - S_1A + S_2I)\).`, T`For \(A^4\): multiply the equation by \(A\), then replace \(A^3\) using the equation again. For a long polynomial, divide it by the characteristic polynomial; only the remainder survives.`],
  trap: T`Don't forget \(I\) on the constant term, and check \(AA^{-1} = I\) at the end.` },
'm1.diag': {
  idea: T`A matrix is diagonalisable if it has enough independent eigenvectors to use as a new set of axes; in those axes it is just a list of stretches \(D\).`,
  feyn: T`Put the eigenvectors side by side as the columns of \(M\). In the "eigenvector language" the matrix does nothing but stretch each axis, so \(M^{-1}AM = D\) with the eigenvalues on the diagonal. It works only if you get 3 independent eigenvectors for a 3×3 matrix.`,
  ex: T`<b>Sound equaliser.</b> Music is a mix of frequencies. An equaliser splits it into separate bands (the eigenvectors), turns each band up or down by its own factor (the eigenvalues), and mixes it back. Diagonalising does exactly that to a matrix.`,
  recipe: [T`Find the eigenvalues and eigenvectors (recipe 1.a).`, T`Check: for every repeated \(\lambda\), the number of eigenvectors (geometric multiplicity) must equal how many times \(\lambda\) repeats (algebraic multiplicity).`, T`Modal matrix \(M\) = eigenvectors as columns; \(D\) = eigenvalues in the same order.`, T`Write \(M^{-1}AM = D\). For a symmetric matrix, eigenvectors are perpendicular; normalising them gives an orthogonal \(M\) with \(M^{-1} = M^T\).`],
  trap: T`If a repeated eigenvalue gives only one eigenvector, the answer is "NOT diagonalisable". Say why (AM ≠ GM).` }
});
Object.assign(CH.A, {
'M22 Q2 A': T`Find the three stretch factors of A, then push them through \(4/\lambda\) and \(\lambda^2 - 4\). The eigenvectors don't change when you do that.`,
'M22 Q3 A': T`A symmetric matrix (mirror image across the diagonal): expect real eigenvalues and perpendicular eigenvectors.`,
'D22 Q5 b': T`Find the stretch directions. Watch the repeated root: here it gives only ONE direction.`,
'D23 Q2 a': T`Symmetric again, so the eigenvectors come out perpendicular. Use that as your check.`,
'M24 Q4 a': T`A non-symmetric matrix with a repeated root. Count the free variables to see how many eigenvectors you get.`,
'D24 Q2 a': T`The most repeated matrix in these papers (4×). The repeated \(\lambda = -3\) gives a whole plane of eigenvectors (2 free variables).`,
'M25 Q2 a': T`Symmetric matrix: one simple and one repeated eigenvalue. The repeated one still gives 2 eigenvectors.`,
'D25 Q2 a': T`Same matrix as May 2022 / Dec 2024. Learn this one by heart.`,
'M22 Q1.2 (MCQ)': T`adj A "undoes" A and multiplies by the determinant, so each eigenvalue becomes \(|A|/\lambda\).`,
'D22 Q1 a': T`A triangular matrix: the eigenvalues are sitting on the diagonal. Then push them through the formula.`,
'M23 Q1 a': T`Eigenvalues of A are −3, −3, 5 (the famous matrix). Push each through \(4/\lambda + \lambda^3 + 1\).`,
'D23 Q1 a': T`No need to solve anything: sum of eigenvalues = trace, product = determinant.`,
'M24 Q1 a': T`Triangular, so \(\lambda\) = diagonal = −1, 3, −2. Then compute \(\lambda^3 + 5\lambda + 8\).`,
'D24 Q1 a': T`Same formula, different triangular matrix: \(\lambda = -1, 2, -2\). The big off-diagonal numbers don't matter.`,
'M25 Q1 a': T`Find \(\lambda\) = 1, 1, 5, then cube each and add 1.`,
'D25 Q1 a': T`Find \(\lambda\) = 1, −1, 4, then compute \(\lambda^3 - 3\lambda^2 + \lambda\) for each.`,
'D22 Q2 b': T`A 2×2 Cayley–Hamilton: \(A^2 - 2A - 15I = 0\). Use it to shrink the cubic polynomial down to something linear in A.`,
'M23 Q5 b': T`Just the verification: show \(A^3 - S_1A^2 + S_2A - |A|I\) really is the zero matrix.`,
'D23 Q3 b': T`Verify the rule, then use it twice: divide by A to get \(A^{-1}\), multiply by A to get \(A^4\).`,
'M24 Q2 a': T`Same matrix as Dec 2023 Q3b. \(A^{-2}\) is just \(A^{-1}\) multiplied by itself.`,
'D24 Q3 b': T`Characteristic equation \(\lambda^3 - 5\lambda^2 + 7\lambda - 3 = 0\). Use it for both \(A^{-1}\) and \(A^4\).`,
'M25 Q4 a': T`A long polynomial in A: divide it by the characteristic polynomial. Only the small remainder is left to compute.`,
'D25 Q4 a': T`Third time for this matrix (Dec 2023, May 2024). Same \(A^{-1}\) and \(A^4\).`,
'M22 Q4 A': T`A symmetric matrix is always diagonalisable. Find the eigenvectors, stack them into M, and D holds the eigenvalues.`,
'D22 Q4 c': T`Symmetric, with eigenvalues 0, 3, 15. A zero eigenvalue is fine (it just means |A| = 0).`,
'M23 Q4 c': T`Repeated \(\lambda = -1\) with 2 free variables, so it IS diagonalisable. Asked 3 times.`,
'D23 Q6 a': T`Trap question: the paper says "show it is diagonalisable", but \(\lambda = 2\) repeats and gives only 1 eigenvector, so it is NOT diagonalisable.`,
'M24 Q5 a': T`Same as May 2023 Q4c.`,
'D24 Q6 a': T`The famous −2, 2, −3 matrix again: \(\lambda = 5, -3, -3\) with 3 independent eigenvectors.`,
'M25 Q6 b': T`Same as May 2023 Q4c (third time).`,
'D25 Q6 b': T`Three different eigenvalues means three independent eigenvectors, so it is automatically diagonalisable.`
});
Object.assign(CH.F, {
'M22 Q2 A': T`\(\lambda(A) = -3, -3, 5\); \(\lambda(4A^{-1}) = -\tfrac43, -\tfrac43, \tfrac45\); \(\lambda(A^2 - 4I) = 5, 5, 21\), with the same eigenvectors as A: \((2,-1,0)^T, (3,0,1)^T\) for 5 and \((1,2,-1)^T\) for 21`,
'M22 Q1.2 (MCQ)': T`\(\lambda(A) = 1, 2, 3\), \(|A| = 6\), so \(\lambda(\text{adj}A) = \tfrac{6}{\lambda} = 6, 3, 2\)`,
'D22 Q1 a': T`\(\lambda(A) = 2, 3\); eigenvalues of \(A^3 + 6A^{-1} + 2I\) are \(8 + 3 + 2 = 13\) and \(27 + 2 + 2 = 31\)`,
'M23 Q1 a': T`\(\lambda = -3, -3, 5\); eigenvalues of \(4A^{-1} + A^3 + I\): \(-\tfrac{82}{3}, -\tfrac{82}{3}, \tfrac{634}{5}\)`,
'D23 Q1 a': T`Sum = trace = 8 + 7 + 3 = 18; product = \(|A| = 0\) (eigenvalues are 0, 3, 15)`,
'M24 Q1 a': T`\(\lambda = -1, 3, -2\); eigenvalues of \(A^3 + 5A + 8I\): \(2, 50, -10\)`,
'D24 Q1 a': T`\(\lambda = -1, 2, -2\); eigenvalues of \(A^3 + 5A + 8I\): \(2, 26, -10\)`,
'M25 Q1 a': T`\(\lambda = 1, 1, 5\); characteristic roots of \(A^3 + I\): \(2, 2, 126\)`,
'D25 Q1 a': T`\(\lambda = 1, -1, 4\); eigenvalues of \(A^3 - 3A^2 + A\): \(-1, -5, 20\)`,
'M24 Q2 a': T`C–H verified; \(A^{-1} = \tfrac{1}{40}(A^2 + A - 18I)\); \(A^{-2} = (A^{-1})^2 = \begin{bmatrix}\frac{67}{800} & -\frac{1}{160} & -\frac{39}{800}\\ -\frac{43}{400} & \frac{9}{80} & \frac{31}{400}\\ \frac{3}{160} & -\frac{1}{32} & \frac{9}{160}\end{bmatrix}\)`,
'D23 Q6 a': T`\(\lambda = 1, 2, 2\); for \(\lambda = 2\), rank\((A - 2I) = 2\), so only 1 eigenvector: AM = 2 ≠ GM = 1, so A is <b>NOT diagonalisable</b>`
});
})();
