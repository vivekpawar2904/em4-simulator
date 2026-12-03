/* PYQ map — Module 1: Matrices */
(function () {
'use strict';
const { L, q, T } = window.PYQ;
PYQ.mods.m1 = { name: 'Matrices', concepts: [
{ key: 'eig', title: 'Eigenvalues and eigenvectors', calc: 'm1-eig',
  simple: T`Multiply a vector by a matrix and it usually turns and stretches. A few special directions only get stretched (or flipped), never turned: those are the <b>eigenvectors</b>, and the stretch factor is the <b>eigenvalue</b> λ. You find λ from \(|A - \lambda I| = 0\), then solve \((A - \lambda I)X = 0\) for X.`,
  real: T`<b>Google PageRank:</b> treat the web as a big matrix of links. The ranking of every page is the eigenvector of that matrix for eigenvalue 1, so a page linked from important pages scores higher.`,
  industry: T`Search ranking (Google), PCA in machine learning (the main directions of a dataset are eigenvectors of its covariance matrix; "eigenfaces" in face recognition), natural frequencies and vibration modes of bridges, buildings and car bodies, and recommendation systems.`,
  qs: [
    q('M22', 'Q2 A', 5, T`\(A = \begin{bmatrix}-2&2&-3\\2&1&-6\\-1&-2&0\end{bmatrix}\): eigenvalues of A, of \(4A^{-1}\), and an eigenvector of \(A^2 - 4I\)`, { rep: 'A-223', loads: [L('m1-eig', { A: '-2 2 -3\n2 1 -6\n-1 -2 0' }, 'Eigen of A'), L('m1-rel', { A: '-2 2 -3\n2 1 -6\n-1 -2 0', p: '4A^-1' }, '4A⁻¹'), L('m1-rel', { A: '-2 2 -3\n2 1 -6\n-1 -2 0', p: 'A^2 - 4I' }, 'A² − 4I')] }),
    q('M22', 'Q3 A', 5, T`Eigenvalues and eigenvectors of \(\begin{bmatrix}3&-1&1\\-1&3&-1\\1&-1&3\end{bmatrix}\)`, { loads: [L('m1-eig', { A: '3 -1 1\n-1 3 -1\n1 -1 3' })] }),
    q('D22', 'Q5 b', 6, T`Eigenvalues and eigenvectors of \(\begin{bmatrix}4&6&6\\1&3&2\\-1&-5&-2\end{bmatrix}\)`, { rep: 'A466', loads: [L('m1-eig', { A: '4 6 6\n1 3 2\n-1 -5 -2' })] }),
    q('D23', 'Q2 a', 6, T`Eigenvalues and eigenvectors of \(\begin{bmatrix}3&-1&1\\-1&5&-1\\1&-1&3\end{bmatrix}\)`, { loads: [L('m1-eig', { A: '3 -1 1\n-1 5 -1\n1 -1 3' })] }),
    q('M24', 'Q4 a', 6, T`Eigenvalues and eigenvectors of \(\begin{bmatrix}3&10&5\\-2&-3&-4\\3&5&7\end{bmatrix}\)`, { loads: [L('m1-eig', { A: '3 10 5\n-2 -3 -4\n3 5 7' })] }),
    q('D24', 'Q2 a', 6, T`Eigenvalues and eigenvectors of \(\begin{bmatrix}-2&2&-3\\2&1&-6\\-1&-2&0\end{bmatrix}\)`, { rep: 'A-223', loads: [L('m1-eig', { A: '-2 2 -3\n2 1 -6\n-1 -2 0' })] }),
    q('M25', 'Q2 a', 6, T`Eigenvalues and eigenvectors of \(\begin{bmatrix}6&-2&2\\-2&3&-1\\2&-1&3\end{bmatrix}\)`, { rep: 'A622', loads: [L('m1-eig', { A: '6 -2 2\n-2 3 -1\n2 -1 3' })] }),
    q('D25', 'Q2 a', 6, T`Eigenvalues and eigenvectors of \(\begin{bmatrix}-2&2&-3\\2&1&-6\\-1&-2&0\end{bmatrix}\)`, { rep: 'A-223', loads: [L('m1-eig', { A: '-2 2 -3\n2 1 -6\n-1 -2 0' })] })
  ] },
{ key: 'pA', title: 'Eigenvalues of p(A), A⁻¹, adj A (properties)', calc: 'm1-rel',
  simple: T`Once you know the eigenvalues λ of A, you get the eigenvalues of \(A^2, A^{-1}, 5A + 8I\)… for free: put each λ into the same formula (\(\lambda^2,\ 1/\lambda,\ 5\lambda + 8\)). For adj A use \(|A|/\lambda\). Also: sum of eigenvalues = trace, product = |A|.`,
  real: T`<b>Will it grow or die out?</b> If a system moves one step at a time by A (a city's population, an app's users), after k steps it is \(A^k\), whose eigenvalues are \(\lambda^k\). So \(|\lambda| > 1\) means it blows up and \(|\lambda| < 1\) means it fades, and you can tell without multiplying any matrices.`,
  industry: T`Stability checks of digital filters and control loops, how fast PageRank's power iteration converges (it depends on \(|\lambda_2|^k\)), population and Markov models, and numerical eigen-solvers (shift-and-invert uses the eigenvalues of \((A - sI)^{-1}\)).`,
  qs: [
    q('M22', 'Q1.2 (MCQ)', 2, T`\(A = \begin{bmatrix}2&0&-1\\0&2&0\\-1&0&2\end{bmatrix}\): eigenvalues of adj A`, { loads: [L('m1-rel', { A: '2 0 -1\n0 2 0\n-1 0 2', p: '' })] }),
    q('D22', 'Q1 a', 5, T`\(A = \begin{bmatrix}2&4\\0&3\end{bmatrix}\): eigenvalues of \(A^3 + 6A^{-1} + 2I\)`, { loads: [L('m1-rel', { A: '2 4\n0 3', p: 'A^3 + 6A^-1 + 2I' })] }),
    q('M23', 'Q1 a', 5, T`\(A = \begin{bmatrix}-2&2&-3\\2&1&-6\\-1&-2&0\end{bmatrix}\): eigenvalues of \(4A^{-1} + A^3 + I\)`, { loads: [L('m1-rel', { A: '-2 2 -3\n2 1 -6\n-1 -2 0', p: '4A^-1 + A^3 + I' })] }),
    q('D23', 'Q1 a', 5, T`\(A = \begin{bmatrix}8&-6&2\\-6&7&-4\\2&-4&3\end{bmatrix}\): sum and product of the eigenvalues`, { note: 'Sum = trace = 18, product = |A| = 0 (no need to find λ).', loads: [L('m1-rel', { A: '8 -6 2\n-6 7 -4\n2 -4 3', p: '' })] }),
    q('M24', 'Q1 a', 5, T`\(A = \begin{bmatrix}-1&2&3\\0&3&5\\0&0&-2\end{bmatrix}\): eigenvalues of \(A^3 + 5A + 8I\)`, { loads: [L('m1-rel', { A: '-1 2 3\n0 3 5\n0 0 -2', p: 'A^3 + 5A + 8I' })] }),
    q('D24', 'Q1 a', 5, T`\(A = \begin{bmatrix}-1&2&38\\0&2&37\\0&0&-2\end{bmatrix}\): eigenvalues of \(A^3 + 5A + 8I\)`, { note: 'Same polynomial as May 2024 Q1a, different triangular matrix.', loads: [L('m1-rel', { A: '-1 2 38\n0 2 37\n0 0 -2', p: 'A^3 + 5A + 8I' })] }),
    q('M25', 'Q1 a', 5, T`\(A = \begin{bmatrix}2&2&1\\1&3&1\\1&2&2\end{bmatrix}\): characteristic roots of \(A^3 + I\)`, { loads: [L('m1-rel', { A: '2 2 1\n1 3 1\n1 2 2', p: 'A^3 + I' })] }),
    q('D25', 'Q1 a', 5, T`\(A = \begin{bmatrix}4&6&6\\1&3&2\\-1&-4&-3\end{bmatrix}\): eigenvalues of \(A^3 - 3A^2 + A\)`, { loads: [L('m1-rel', { A: '4 6 6\n1 3 2\n-1 -4 -3', p: 'A^3 - 3A^2 + A' })] })
  ] },
{ key: 'ch', title: 'Cayley–Hamilton theorem', calc: 'm1-ch',
  simple: T`Every square matrix satisfies its own characteristic equation: if \(|A - \lambda I| = \lambda^3 - S_1\lambda^2 + S_2\lambda - S_3\), then \(A^3 - S_1A^2 + S_2A - S_3I = 0\). So big powers and \(A^{-1}\) can be written using only \(A^2, A\) and I, with no long multiplication.`,
  real: T`<b>Fast powers:</b> the Fibonacci numbers come from powers of \(\begin{bmatrix}1&1\\1&0\end{bmatrix}\). Cayley–Hamilton (\(A^2 = A + I\)) turns any \(A^n\) into \(F_nA + F_{n-1}I\), so even the 100th power needs no repeated multiplication.`,
  industry: T`Control engineering (state-transition matrix \(e^{At}\), controllability tests), the Hill cipher in cryptography (needs \(A^{-1}\) mod 26), robotics and graphics transforms, and fast matrix-power algorithms.`,
  qs: [
    q('D22', 'Q2 b', 6, T`Verify C–H and find \(A^{-1}\) for \(A = \begin{bmatrix}1&8\\2&1\end{bmatrix}\); hence find \(2A^3 - A^2 - 35A - 44I\)`, { loads: [L('m1-ch', { A: '1 8\n2 1', p: '2 -1 -35 -44' })] }),
    q('M23', 'Q5 b', 6, T`Verify C–H for \(\begin{bmatrix}4&6&6\\1&3&2\\-1&-5&-2\end{bmatrix}\)`, { loads: [L('m1-ch', { A: '4 6 6\n1 3 2\n-1 -5 -2', p: '' })] }),
    q('D23', 'Q3 b', 6, T`Verify C–H and find \(A^{-1}\) and \(A^4\) for \(\begin{bmatrix}1&2&3\\2&-1&4\\3&1&-1\end{bmatrix}\)`, { rep: 'A123', loads: [L('m1-ch', { A: '1 2 3\n2 -1 4\n3 1 -1', p: '1 0 0 0 0' }, 'A⁻¹ and A⁴')] }),
    q('M24', 'Q2 a', 6, T`Verify C–H for \(\begin{bmatrix}1&2&3\\2&-1&4\\3&1&-1\end{bmatrix}\); find \(A^{-1}\) and \(A^{-2}\)`, { rep: 'A123', note: T`\(A^{-2} = (A^{-1})^2\): square the \(A^{-1}\) shown.`, loads: [L('m1-ch', { A: '1 2 3\n2 -1 4\n3 1 -1', p: '' })] }),
    q('D24', 'Q3 b', 6, T`Verify C–H and find \(A^{-1}\) and \(A^4\) for \(\begin{bmatrix}2&1&1\\0&1&0\\1&1&2\end{bmatrix}\)`, { loads: [L('m1-ch', { A: '2 1 1\n0 1 0\n1 1 2', p: '1 0 0 0 0' }, 'A⁻¹ and A⁴')] }),
    q('M25', 'Q4 a', 6, T`Verify C–H for \(\begin{bmatrix}3&10&5\\-2&-3&-4\\3&5&7\end{bmatrix}\); find \(A^6 - 6A^5 + 9A^4 + 4A^3 - 12A^2 + 2A - I\)`, { loads: [L('m1-ch', { A: '3 10 5\n-2 -3 -4\n3 5 7', p: '1 -6 9 4 -12 2 -1' })] }),
    q('D25', 'Q4 a', 6, T`Verify C–H and find \(A^{-1}\) and \(A^4\) for \(\begin{bmatrix}1&2&3\\2&-1&4\\3&1&-1\end{bmatrix}\)`, { rep: 'A123', loads: [L('m1-ch', { A: '1 2 3\n2 -1 4\n3 1 -1', p: '1 0 0 0 0' }, 'A⁻¹ and A⁴')] })
  ] },
{ key: 'diag', title: 'Similarity and diagonalisation', calc: 'm1-eig',
  simple: T`Two matrices are similar if \(B = P^{-1}AP\); they share eigenvalues. Diagonalising means using the eigenvectors as new axes, where A just scales each axis: \(M^{-1}AM = D\). It works only when there are n independent eigenvectors (for every λ, algebraic multiplicity = geometric multiplicity). Then \(A^n = MD^nM^{-1}\) is easy.`,
  real: T`<b>Gym membership model:</b> each month some active members go inactive and some come back, at fixed rates (a 2×2 transition matrix). Diagonalising it gives the numbers after n months in one step and shows the long-run split of active and inactive members.`,
  industry: T`Customer churn and Markov models, modal analysis (splitting coupled vibrations of a structure into independent modes), solving coupled circuit and differential-equation systems, and quantum mechanics.`,
  qs: [
    q('M22', 'Q4 A', 5, T`Show \(\begin{bmatrix}6&-2&2\\-2&3&-1\\2&-1&3\end{bmatrix}\) is diagonalisable; find the diagonal form and the diagonalising matrix`, { rep: 'A622', loads: [L('m1-eig', { A: '6 -2 2\n-2 3 -1\n2 -1 3' })] }),
    q('D22', 'Q4 c', 8, T`Show \(\begin{bmatrix}8&-6&2\\-6&7&-4\\2&-4&3\end{bmatrix}\) is diagonalisable; find the transforming and diagonal matrices`, { loads: [L('m1-eig', { A: '8 -6 2\n-6 7 -4\n2 -4 3' })] }),
    q('M23', 'Q4 c', 8, T`Show \(\begin{bmatrix}-9&4&4\\-8&3&4\\-16&8&7\end{bmatrix}\) is diagonalisable; find the transforming and diagonal matrices`, { rep: 'A-944', loads: [L('m1-eig', { A: '-9 4 4\n-8 3 4\n-16 8 7' })] }),
    q('D23', 'Q6 a', 6, T`Show \(\begin{bmatrix}4&6&6\\1&3&2\\-1&-5&-2\end{bmatrix}\) is diagonalisable; find the diagonal form and the transforming matrix`, { rep: 'A466', note: 'Careful: λ = 1, 2, 2 and λ = 2 has only one independent eigenvector, so this matrix is NOT diagonalisable. Show AM = 2 ≠ GM = 1 in the exam.', loads: [L('m1-eig', { A: '4 6 6\n1 3 2\n-1 -5 -2' })] }),
    q('M24', 'Q5 a', 6, T`Show \(\begin{bmatrix}-9&4&4\\-8&3&4\\-16&8&7\end{bmatrix}\) is diagonalisable; find D and M`, { rep: 'A-944', loads: [L('m1-eig', { A: '-9 4 4\n-8 3 4\n-16 8 7' })] }),
    q('D24', 'Q6 a', 6, T`Show \(\begin{bmatrix}-2&2&-3\\2&1&-6\\-1&-2&0\end{bmatrix}\) is diagonalisable; find the diagonal form and the transforming matrix`, { rep: 'A-223', loads: [L('m1-eig', { A: '-2 2 -3\n2 1 -6\n-1 -2 0' })] }),
    q('M25', 'Q6 b', 6, T`Show \(\begin{bmatrix}-9&4&4\\-8&3&4\\-16&8&7\end{bmatrix}\) is diagonalisable; find D and M`, { rep: 'A-944', loads: [L('m1-eig', { A: '-9 4 4\n-8 3 4\n-16 8 7' })] }),
    q('D25', 'Q6 b', 6, T`Show \(\begin{bmatrix}4&2&-2\\-5&3&2\\-2&4&1\end{bmatrix}\) is diagonalisable; find D and M`, { loads: [L('m1-eig', { A: '4 2 -2\n-5 3 2\n-2 4 1' })] })
  ] },
{ key: 'minp', title: 'Derogatory matrices and the minimal polynomial', calc: 'm1-eig', self: true,
  simple: T`The characteristic polynomial always gives 0 when you put A in it, but sometimes a smaller polynomial does too. The smallest one (leading coefficient 1) is the <b>minimal polynomial</b>. If its degree is less than the size n, A is <b>derogatory</b>. A is diagonalisable exactly when the minimal polynomial has no repeated factor.`,
  real: T`<b>A mirror flip:</b> reflecting an image twice gives the original back, so the reflection matrix F satisfies \(F^2 = I\). Its minimal polynomial is \(\lambda^2 - 1\) even when F is 3×3, so it is derogatory: you only ever need "flip" or "don't flip".`,
  industry: T`Coding theory (CRC checks and linear-feedback shift registers in networking and storage use minimal polynomials), control theory (the smallest model that behaves the same), and computer algebra systems.`,
  qs: [], note: 'Self-learning topic: not asked May 2022 – Dec 2025. The eigen calculator also prints the minimal polynomial and says whether A is derogatory.' },
{ key: 'fn', title: 'Functions of a square matrix (eᴬ, Aⁿ, sin A)', calc: 'm1-fn', self: true,
  simple: T`For a 2×2 matrix, any function can be written as \(f(A) = \alpha A + \beta I\) (thanks to Cayley–Hamilton). Find α and β from the eigenvalues: \(f(\lambda_1) = \alpha\lambda_1 + \beta\), \(f(\lambda_2) = \alpha\lambda_2 + \beta\). That's how you get \(e^A\), \(A^{50}\) or sin A.`,
  real: T`<b>Spring or circuit over time:</b> a mass on a spring, or an RLC circuit, follows \(\dot x = Ax\), and its state after t seconds is \(x(t) = e^{At}x(0)\). The matrix exponential predicts where the system will be later.`,
  industry: T`Control systems (state-transition matrix), robotics and 3-D graphics (rotations as matrix exponentials), continuous-time Markov chains in reliability and queueing, and network analysis.`,
  qs: [], note: 'Self-learning topic: not asked May 2022 – Dec 2025.' }
] };
})();
