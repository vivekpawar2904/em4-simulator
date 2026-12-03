/* PYQ map — Module 2: Complex integration */
(function () {
'use strict';
const { L, q, T } = window.PYQ;
PYQ.mods.m2 = { name: 'Complex Integration', concepts: [
{ key: 'line', title: 'Line integral of a complex function', calc: 'm2-line',
  simple: T`Walk along a path in the complex plane and keep adding \(f(z)\,dz\). Put \(z = x + iy\), \(dz = dx + i\,dy\), write everything in one variable (x, y or t) and integrate normally. If f is analytic, only the end points matter. If not (like \(x^2 + iy\) or |z|), different paths can give different answers.`,
  real: T`<b>Walking up a hill:</b> a zig-zag path and a straight path can take different effort when the "force field" isn't conservative. Aircraft lift works the same way: the circulation around a wing is a contour integral of the complex velocity, and lift = ρ·V·Γ (Kutta–Joukowski).`,
  industry: T`Aerodynamics (airfoil lift and flow around bodies), electrostatics and fluid potentials, and signal processing (the inverse Z and Laplace transforms are contour integrals).`,
  qs: [
    q('M22', 'Q2 B', 5, T`\(\int_0^{1+i}(x^2 - iy)\,dz\) along (i) \(x^2 = y\), (ii) \(y = x\)`, { loads: [L('m2-line', { f: 'x^2-i*y', path: 'yx', gx: 'x^2', x1: '0', x2: '1' }, '(i) y = x²'), L('m2-line', { f: 'x^2-i*y', path: 'yx', gx: 'x', x1: '0', x2: '1' }, '(ii) y = x')] }),
    q('D22', 'Q1 b', 5, T`\(\int_0^{1+i}(x^2 + iy)\,dz\) along (i) \(y = x\), (ii) \(y = x^2\)`, { loads: [L('m2-line', { f: 'x^2+i*y', path: 'yx', gx: 'x', x1: '0', x2: '1' }, '(i) y = x'), L('m2-line', { f: 'x^2+i*y', path: 'yx', gx: 'x^2', x1: '0', x2: '1' }, '(ii) y = x²')] }),
    q('M23', 'Q1 b', 5, T`\(\int_C |z|\,dz\), C = left half of \(|z| = 1\) from \(-i\) to \(i\)`, { loads: [L('m2-line', { f: 'abs(z)', path: 'arc', c: '0', r: '1', t1: '3*pi/2', t2: 'pi/2' })] }),
    q('D23', 'Q1 b', 5, T`\(\int z^2\,dz\) from A(0, 0) to B(1, 1) along the straight line AB`, { loads: [L('m2-line', { f: 'z^2', path: 'line', z1: '0', z2: '1+i' })] }),
    q('M24', 'Q1 b', 5, T`\(\int_0^{1+i}(x - y + ix^2)\,dz\) along the parabola \(y^2 = x\)`, { rep: 'L-xyix2', loads: [L('m2-line', { f: 'x-y+i*x^2', path: 'xy', gy: 'y^2', y1: '0', y2: '1' })] }),
    q('D24', 'Q1 b', 5, T`\(\int (x^2 + ixy)\,dz\) from A(1, 1) to B(2, 4) along \(y = x^2\)`, { loads: [L('m2-line', { f: 'x^2+i*x*y', path: 'yx', gx: 'x^2', x1: '1', x2: '2' })] }),
    q('M25', 'Q1 b', 5, T`\(\int (x^2 - 2iy)\,dz\) along \(y = 2x^2\) from 0 to \(3 + 18i\)`, { loads: [L('m2-line', { f: 'x^2-2*i*y', path: 'yx', gx: '2*x^2', x1: '0', x2: '3' })] }),
    q('D25', 'Q1 b', 5, T`\(\int_0^{1+i}(x - y + ix^2)\,dz\) along (i) \(y^2 = x\), (ii) \(y = x\)`, { rep: 'L-xyix2', loads: [L('m2-line', { f: 'x-y+i*x^2', path: 'xy', gy: 'y^2', y1: '0', y2: '1' }, '(i) y² = x'), L('m2-line', { f: 'x-y+i*x^2', path: 'yx', gx: 'x', x1: '0', x2: '1' }, '(ii) y = x')] })
  ] },
{ key: 'cauchy', title: "Cauchy's theorem and Cauchy's integral formula", calc: 'm2-res',
  simple: T`If f has no bad points (singularities) inside a closed loop, the integral around the loop is 0. That's Cauchy's theorem. If the only bad point inside is \(z = a\) in \(\dfrac{f(z)}{z-a}\), the answer is just \(2\pi i\,f(a)\): Cauchy's integral formula. The whole loop's value is decided by one point.`,
  real: T`<b>A sealed water tank:</b> with no tap or leak inside, the net flow across its wall is zero. Put one tap inside and the total flow is decided entirely by that tap. Poles act like taps, and Cauchy's formula measures them.`,
  industry: T`Evaluating hard real integrals in physics and electrical engineering, the inverse Laplace transform (Bromwich contour integral), and the Nyquist stability criterion in control systems (built on the argument principle).`,
  qs: [
    q('M22', 'Q1.4 (MCQ)', 2, T`\(\oint_C \dfrac{\cos \pi z}{z^2 - 1}dz\), C: \(|z| = 1/2\)`, { note: 'Both poles ±1 lie outside the circle, so the integral is 0 (Cauchy\'s theorem).', loads: [L('m2-res', { num: 'cos(pi*z)', den: 'z^2-1', c: '0', r: '0.5' })] }),
    q('M22', 'Q3 B', 5, T`\(\oint_C \dfrac{\sin \pi z^2 + \cos \pi z^2}{(z-1)(z-2)}dz\), C: \(|z| = 3\)`, { loads: [L('m2-res', { num: 'sin(pi*z^2)+cos(pi*z^2)', den: '(z-1)*(z-2)', c: '0', r: '3' })] }),
    q('D23', 'Q3 a', 6, T`\(\oint_C \dfrac{z^2}{(z-1)(z-2)}dz\), C: \(|z - 1| = 1\)`, { note: 'As printed, the pole z = 2 lies ON the circle |z − 1| = 1, so strictly the integral is not defined. Model answers count only z = 1 inside: 2πi × (−1) = −2πi. Mention the issue in your answer.', loads: [L('m2-res', { num: 'z^2', den: '(z-1)*(z-2)', c: '1', r: '0.9' }, 'Pole z = 1 only')] }),
    q('D24', 'Q3 a', 6, T`\(\oint_C \dfrac{z + 8}{z^2 + 5z + 6}dz\), C: \(|z| = 5\)`, { loads: [L('m2-res', { num: 'z+8', den: 'z^2+5*z+6', c: '0', r: '5' })] })
  ] },
{ key: 'series', title: 'Taylor and Laurent series', calc: 'm2-lau',
  simple: T`A Taylor series writes f as \(a_0 + a_1(z-a) + a_2(z-a)^2 + \cdots\) inside a circle with no poles. A Laurent series also allows negative powers \(\dfrac{b_1}{z-a} + \dfrac{b_2}{(z-a)^2} + \cdots\), so it works in a ring between poles. Each ring gives a different series for the same function. Main tool: \(\dfrac{1}{1-t} = 1 + t + t^2 + \cdots\) for \(|t| < 1\).`,
  real: T`<b>Your calculator's sin and eˣ keys</b> use truncated series. And every Z-transform \(X(z) = \sum x(k)z^{-k}\) is a Laurent series, so its ROC is exactly the ring where that series converges.`,
  industry: T`Digital signal processing (Z-transform and ROC), maths libraries in every CPU and GPU (series and polynomial approximations), physics approximations, and circuit analysis.`,
  qs: [
    q('D22', 'Q3 b', 6, T`Laurent series of \(\dfrac{1}{z^2 + 4z + 3}\) for (i) \(|z| < 1\), (ii) \(1 < |z| < 3\), (iii) \(|z| > 3\)`, { loads: [L('m2-lau', { p: '0', q: '1', a: '-1', b: '-3' })] }),
    q('M23', 'Q3 b', 6, T`Taylor and Laurent series of \(\dfrac{z - 1}{z^2 - 2z - 3}\)`, { loads: [L('m2-lau', { p: '1', q: '-1', a: '-1', b: '3' })] }),
    q('D23', 'Q4 c', 8, T`All Laurent expansions of \(\dfrac{1}{(z-1)(z+2)}\) about \(z = 0\), with regions`, { loads: [L('m2-lau', { p: '0', q: '1', a: '1', b: '-2' })] }),
    q('M24', 'Q3 a', 6, T`Laurent series of \(\dfrac{4z + 3}{(z-3)\,z\,(z+2)}\) valid for \(2 < |z| < 3\)`, { loads: [L('m2-lau2', { num: '4 3', poles: '3, 0, -2', c: '0' })] }),
    q('D24', 'Q4 c', 8, T`All Laurent expansions of \(\dfrac{1}{(z+1)(z-2)}\) about \(z = 0\), with regions`, { loads: [L('m2-lau', { p: '0', q: '1', a: '-1', b: '2' })] }),
    q('M25', 'Q3 c', 8, T`All Laurent expansions of \(\dfrac{z}{(z-1)(z-2)}\) about \(z = -2\)`, { loads: [L('m2-lau2', { num: '1 0', poles: '1, 2', c: '-2' })] }),
    q('D25', 'Q3 c', 8, T`All Laurent expansions of \(\dfrac{7z - 2}{z(z-2)(z+1)}\) about \(z = -1\)`, { loads: [L('m2-lau2', { num: '7 -2', poles: '0, 2, -1', c: '-1' })] })
  ] },
{ key: 'sing', title: 'Zeros, singularities and poles', calc: 'm2-res',
  simple: T`A singularity is a point where f stops being analytic, usually where it blows up. A pole of order m behaves like \(\dfrac{1}{(z-a)^m}\). A removable singularity can be patched (like \(\frac{\sin z}{z}\) at 0). An essential one (like \(e^{1/z}\) at 0) has infinitely many negative powers. Finding and classifying the poles is step one of every residue question.`,
  real: T`<b>Resonance:</b> the poles of a speaker's or a bridge's transfer function are the frequencies where it vibrates wildly, like pushing a swing in rhythm. Engineers move the poles to keep systems calm.`,
  industry: T`Filter design with pole–zero plots (audio equalisers, noise cancellation), control-system stability (poles must stay in the left half-plane or inside the unit circle), and antenna and RF design.`,
  qs: [], note: 'Not asked on its own May 2022 – Dec 2025, but every residue question starts by locating and classifying the poles (see the residue questions below).' },
{ key: 'res', title: "Residues and Cauchy's residue theorem", calc: 'm2-res',
  simple: T`The residue at a pole is the coefficient of \(\dfrac{1}{z-a}\) in its Laurent series. Simple pole: \(\lim (z-a)f(z)\). Pole of order m: differentiate m − 1 times. Residue theorem: \(\oint_C f\,dz = 2\pi i \times\) (sum of the residues of the poles inside C). A hard integral becomes a few limits.`,
  real: T`<b>Counting the cash in a mall:</b> to know the total money inside, you only visit the cash counters inside the building. Poles outside the loop don't count at all.`,
  industry: T`Inverse Z and Laplace transforms (a sum of residues gives the time signal), definite integrals in wave, antenna and heat problems, probability (inverting characteristic functions), and control (Nyquist plots).`,
  qs: [
    q('M22', 'Q1.3 (MCQ)', 2, T`Residue of \(f(z) = \dfrac{3z^2 + z}{z^2 - 1}\) at \(z = -1\)`, { rep: 'R-3z2z', note: 'The calculator lists the residue at z = −1 (small circle around −1).', loads: [L('m2-res', { num: '3*z^2+z', den: 'z^2-1', c: '-1', r: '0.5' })] }),
    q('M22', 'Q4 B', 5, T`\(\oint_C \dfrac{4z^2 + 1}{(2z-3)(z+1)^2}dz\), C: \(|z| = 4\), by the residue theorem`, { loads: [L('m2-res', { num: '4*z^2+1', den: '(2*z-3)*(z+1)^2', c: '0', r: '4' })] }),
    q('D22', 'Q2 a', 6, T`\(\oint_C \dfrac{1 - 2z}{z(z-1)(z-2)}dz\), C: \(|z| = 1.5\)`, { loads: [L('m2-res', { num: '1-2*z', den: 'z*(z-1)*(z-2)', c: '0', r: '1.5' })] }),
    q('M23', 'Q2 a', 6, T`\(\oint_C \dfrac{(z+4)^2}{z^4 + 5z^3 + 6z^2}dz\), C: \(|z| = 1\)`, { loads: [L('m2-res', { num: '(z+4)^2', den: 'z^4+5*z^3+6*z^2', c: '0', r: '1' })] }),
    q('M24', 'Q5 c', 8, T`\(\oint_C \dfrac{2z - 1}{(2z+1)\,z\,(z+2)}dz\), C: \(|z| = 1\)`, { loads: [L('m2-res', { num: '2*z-1', den: '(2*z+1)*z*(z+2)', c: '0', r: '1' })] }),
    q('M25', 'Q5 a', 6, T`\(\oint_C \dfrac{3z^2 + z}{z^2 - 1}dz\), C: \(|z| = 2\)`, { rep: 'R-3z2z', loads: [L('m2-res', { num: '3*z^2+z', den: 'z^2-1', c: '0', r: '2' })] }),
    q('D25', 'Q5 a', 6, T`\(\oint_C \dfrac{e^z}{(z^2 + \pi^2)^2}dz\), C: \(|z| = 4\)`, { loads: [L('m2-res', { num: 'exp(z)', den: '(z^2+pi^2)^2', c: '0', r: '4' })] })
  ] }
] };
})();
