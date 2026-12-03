/* Feynman cheat sheet — Module 2 text */
(function () {
'use strict';
const T = String.raw;
const CH = window.CHEAT = window.CHEAT || { C: {}, A: {}, F: {}, S: {} };
Object.assign(CH.C, {
'm2.line': {
  idea: T`A complex line integral adds up \(f(z)\,dz\) along a path, just like adding up the work done while walking along a road.`,
  feyn: T`Walk along the path in tiny steps \(dz\). At each step, multiply the value of \(f\) where you stand by the step, and add everything up. To do that with ordinary calculus, describe the path with one variable (\(x = t\), \(y = t^2\)…), so that everything, \(dz\) included, becomes a function of \(t\).`,
  ex: T`<b>Cycling uphill vs on the flat.</b> Going from home to college, the effort you spend depends on the route you take (hills, wind). If \(f\) is not analytic, the integral depends on the path, just like your effort. If \(f\) is analytic (like gravity's potential), only the start and end points matter.`,
  recipe: [T`Write \(z = x + iy\) and \(dz = dx + i\,dy\).`, T`Parametrise the path: for \(y = x^2\) put \(x = t,\ y = t^2,\ dz = (1 + 2it)\,dt\); for a straight line from \(z_1\) to \(z_2\) put \(z = z_1 + t(z_2 - z_1)\), \(0 \le t \le 1\).`, T`Substitute into \(f(x, y)\,dz\). Everything is now in \(t\).`, T`Integrate between the t-limits, then collect the real and imaginary parts.`],
  trap: T`Check the limits: \(y^2 = x\) from 0 to \(1 + i\) means \(y = t,\ x = t^2\), with t from 0 to 1.` },
'm2.cauchy': {
  idea: T`If \(f\) is smooth (analytic) everywhere inside a closed loop, its integral around the loop is 0. Only the "bad points" (poles) inside the loop contribute.`,
  feyn: T`Picture a flat sheet with a few pins sticking up (the poles). A rubber band around the sheet can be shrunk to nothing unless it is caught on a pin. Cauchy's theorem says: no pin inside means the answer is 0. Cauchy's integral formula says: with a pin at \(a\), the answer is \(2\pi i \cdot\) (the rest of the function evaluated at \(a\)).`,
  ex: T`<b>Toll booths on a ring road.</b> Driving a full loop, you only pay at the toll booths inside your route. No booths inside means zero cost. Each booth inside charges its own amount (that amount is the residue).`,
  recipe: [T`Find where the denominator is 0. These are the poles.`, T`Check which poles are inside C: is \(|a - \text{centre}| < \text{radius}\)?`, T`None inside: answer 0. One inside at \(a\): write \(f = \dfrac{\phi(z)}{z - a}\), and the answer is \(2\pi i\,\phi(a)\). For \(\dfrac{\phi(z)}{(z-a)^{n+1}}\) use \(\dfrac{2\pi i}{n!}\phi^{(n)}(a)\).`, T`Several poles inside: use partial fractions, or add the residues (2.d).`],
  trap: T`A pole exactly ON the circle makes the integral undefined. Say so if the paper prints that.` },
'm2.series': {
  idea: T`A Laurent series is a power series that is allowed negative powers too, so it can describe a function near its poles. Which series you get depends on the ring (region) you are in.`,
  feyn: T`The poles split the plane into rings around the centre: inside the first pole, between two poles, outside all of them. In each ring you rewrite every piece \(\dfrac{1}{z - a}\) as a geometric series, \(\dfrac{1}{1 - r} = 1 + r + r^2 + \dots\), making sure that \(|r| < 1\). If \(|z| < |a|\), use \(r = z/a\) (positive powers); if \(|z| > |a|\), use \(r = a/z\) (negative powers).`,
  ex: T`<b>Phone signal zones.</b> Near a tower you use one kind of signal, and far away another. Each ring between two towers needs its own formula. Each Laurent region is a "zone" with its own series, valid only there.`,
  recipe: [T`Use partial fractions: \(f = \dfrac{A}{z - a} + \dfrac{B}{z - b}\).`, T`Mark the regions using the distances of the poles from the centre, e.g. \(|z| < 1\), \(1 < |z| < 3\), \(|z| > 3\).`, T`For each term: if \(|z| < |a|\), write \(\dfrac{1}{z - a} = -\dfrac{1}{a}\cdot\dfrac{1}{1 - z/a} = -\dfrac{1}{a}\sum (z/a)^n\); if \(|z| > |a|\), write \(\dfrac{1}{z - a} = \dfrac{1}{z}\cdot\dfrac{1}{1 - a/z} = \sum \dfrac{a^n}{z^{n+1}}\).`, T`Add the two series for each region. About a centre \(c\), use \(w = z - c\) in place of \(z\).`],
  trap: T`Every geometric series needs \(|r| < 1\). Pick \(z/a\) or \(a/z\) to make that true in the given region.` },
'm2.res': {
  idea: T`\(\oint_C f\,dz = 2\pi i \times\) (sum of the residues inside C). The residue is the "charge" left by a pole.`,
  feyn: T`Near a pole, \(f\) behaves like \(\dfrac{R}{z - a}\) plus harmless terms. Going round the loop, only that \(\dfrac{R}{z - a}\) piece survives, and it gives \(2\pi i R\). So the residue theorem simply adds up the \(R\)'s of the poles inside the loop and multiplies by \(2\pi i\).`,
  ex: T`<b>Counting heat sources with a thermal camera.</b> Walk around a room with a thermometer. The net heat flowing out through your loop only depends on the heaters inside it. Each heater's output is its residue.`,
  recipe: [T`Find the poles and their order (simple, double…), and which ones lie inside C.`, T`Simple pole: \(\text{Res} = \lim_{z\to a}(z - a)f(z)\), or \(\phi(a)/\psi'(a)\).`, T`Pole of order m: \(\text{Res} = \dfrac{1}{(m-1)!}\lim_{z\to a}\dfrac{d^{m-1}}{dz^{m-1}}\big[(z - a)^m f(z)\big]\).`, T`Answer \(= 2\pi i \times\) (sum of the residues of the poles inside C).`],
  trap: T`Factor the denominator fully (\(2z + 1 = 2(z + \frac12)\)) and don't miss a pole at \(z = 0\).` }
});
Object.assign(CH.A, {
'M22 Q2 B': T`Same start and end, two different roads. The answers differ, which proves \(f\) is not analytic.`,
'D22 Q1 b': T`Two roads from 0 to \(1 + i\). Parametrise each one and integrate.`,
'M23 Q1 b': T`On the unit circle \(|z| = 1\), so the integrand is just \(dz\): the answer is end − start \(= i - (-i)\).`,
'D23 Q1 b': T`\(z^2\) is analytic, so any road works: the answer is \(\left[z^3/3\right]\) from 0 to \(1 + i\).`,
'M24 Q1 b': T`Along \(y^2 = x\): let \(y = t\), \(x = t^2\). Everything becomes a polynomial in t.`,
'D24 Q1 b': T`Path \(y = x^2\) from \(x = 1\) to \(x = 2\): put \(x = t\), \(dz = (1 + 2it)\,dt\).`,
'M25 Q1 b': T`Path \(y = 2x^2\), x from 0 to 3 (end point \(3 + 18i\)).`,
'D25 Q1 b': T`Same integrand as May 2024 along two roads (parabola and straight line). Compare the answers.`,
'M22 Q1.4 (MCQ)': T`Poles at ±1; the circle has radius 1/2. No pole inside, so the answer is 0 immediately.`,
'M22 Q3 B': T`The numerator is smooth; poles 1 and 2 are both inside \(|z| = 3\). Use partial fractions plus Cauchy's formula twice.`,
'D23 Q3 a': T`Circle centred at 1 with radius 1. \(z = 1\) is inside; \(z = 2\) sits ON the circle (printing issue).`,
'D24 Q3 a': T`Denominator \((z + 2)(z + 3)\); both poles are inside \(|z| = 5\).`,
'D22 Q3 b': T`Poles at −1 and −3 make three zones: inside 1, between 1 and 3, outside 3.`,
'M23 Q3 b': T`Poles at 3 and −1. Taylor series inside \(|z| < 1\) (no negative powers), Laurent series in the outer rings.`,
'D23 Q4 c': T`Poles at 1 and −2 give the regions \(|z| < 1\), \(1 < |z| < 2\), \(|z| > 2\).`,
'M24 Q3 a': T`Three poles (3, 0, −2), but only one region is asked: \(2 < |z| < 3\).`,
'D24 Q4 c': T`Poles at −1 and 2 give three regions about 0.`,
'M25 Q3 c': T`Centre is \(-2\), so measure distances from −2: pole 1 is 3 away and pole 2 is 4 away. Use \(w = z + 2\).`,
'D25 Q3 c': T`Centre is \(-1\), which is itself a pole, so the first region is the punctured disc \(0 < |z + 1| < 1\).`,
'M22 Q1.3 (MCQ)': T`Simple pole at −1: residue \(= \lim (z + 1)f(z)\).`,
'M22 Q4 B': T`Simple pole at 3/2 and double pole at −1, both inside \(|z| = 4\). Use the derivative formula for the double pole.`,
'D22 Q2 a': T`Poles 0, 1, 2; only 0 and 1 are inside \(|z| = 1.5\).`,
'M23 Q2 a': T`\(z^4 + 5z^3 + 6z^2 = z^2(z + 2)(z + 3)\). Only the double pole at 0 is inside \(|z| = 1\).`,
'M24 Q5 c': T`Poles 0, −1/2, −2. Inside \(|z| = 1\): 0 and −1/2.`,
'M25 Q5 a': T`Both ±1 are inside \(|z| = 2\). Add their residues.`,
'D25 Q5 a': T`Double poles at \(\pm i\pi\) (\(|\pm i\pi| \approx 3.14 < 4\)), so both are inside. Use the derivative formula.`
});
Object.assign(CH.F, {
'D23 Q3 a': T`As printed, \(z = 2\) lies ON \(|z - 1| = 1\), so the integral is strictly undefined. Model answer (only \(z = 1\) inside): \(2\pi i\,(-1) = -2\pi i\)`,
'D25 Q5 a': T`\(\text{Res}_{i\pi} + \text{Res}_{-i\pi} = \dfrac{1}{2\pi^2}\), so \(\oint_C = 2\pi i\cdot\dfrac{1}{2\pi^2} = \dfrac{i}{\pi}\)`,
'M22 Q1.3 (MCQ)': T`\(\text{Res}_{z=-1} = \lim_{z\to-1}\dfrac{3z^2 + z}{z - 1} = \dfrac{2}{-2} = -1\)`,
'M22 Q1.4 (MCQ)': T`\(0\) (no pole inside \(|z| = \tfrac12\))`,
'M23 Q1 b': T`\(\displaystyle\int_C |z|\,dz = \int_C dz = i - (-i) = 2i\)`
});
})();
