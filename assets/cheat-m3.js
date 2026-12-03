/* Feynman cheat sheet — Module 3 text */
(function () {
'use strict';
const T = String.raw;
const CH = window.CHEAT = window.CHEAT || { C: {}, A: {}, F: {}, S: {} };
Object.assign(CH.C, {
'm3.def': {
  idea: T`The Z-transform packs a whole sequence \(f(0), f(1), f(2), \dots\) into one function: \(F(z) = \sum f(k)\,z^{-k}\). The ROC is the set of z for which that sum actually adds up to a finite number.`,
  feyn: T`Think of \(z^{-k}\) as a label meaning "this number belongs to step k". Adding up \(f(k)z^{-k}\) hangs every value on its own hook in one long necklace. Most of these sums are geometric series: \(\sum r^k = \dfrac{1}{1 - r}\), but only when \(|r| < 1\). That condition is the ROC.`,
  ex: T`<b>Monthly SIP statement.</b> Your investment each month is a sequence. The Z-transform is like writing the whole history as one formula. The "discount factor" \(z^{-1}\) per month is how finance turns a cash-flow stream into one present value, and the sum only makes sense if the discount is big enough (the ROC).`,
  recipe: [T`Write \(F(z) = \sum f(k)z^{-k}\) over the k where f is defined (k ≥ 0, k < 0, or all k).`, T`Rewrite each piece as a geometric series \(\sum r^k\) with \(r\) = (something)·\(z^{\pm1}\).`, T`Use \(\sum_{k\ge0} r^k = \dfrac{1}{1 - r}\) and \(\sum_{k\ge1} r^k = \dfrac{r}{1 - r}\), valid for \(|r| < 1\).`, T`The ROC is the condition \(|r| < 1\), solved for \(|z|\). Two-sided sequences give a ring.`],
  trap: T`For k < 0, substitute \(k = -n\) first, so that \(z^{-k} = z^n\).` },
'm3.props': {
  idea: T`Properties are shortcuts: shifting, scaling and convolving sequences turn into simple algebra on \(F(z)\).`,
  feyn: T`Instead of recomputing a sum each time, use the rules. Delay by k steps: multiply by \(z^{-k}\). Multiply by \(a^k\): replace z by \(z/a\). Convolution, the "running mix" of two sequences, becomes plain multiplication: \(Z\{f * g\} = F(z)\,G(z)\).`,
  ex: T`<b>Echo in a room.</b> Your voice (one sequence) mixed with the room's echo pattern (another sequence) gives what people hear. That mixing is convolution, and in the Z-world it is just multiplying the two transforms. Audio apps, Instagram filters and 5G modems all use this trick.`,
  recipe: [T`Find \(F(z)\) and \(G(z)\) separately from the standard table: \(a^k \to \dfrac{z}{z - a}\).`, T`Convolution: \(Z\{f * g\} = F(z)G(z)\), with ROC = overlap of the two ROCs.`, T`If the sequence \(f * g\) itself is wanted: \(\sum_{m=0}^{k} a^m b^{k-m} = \dfrac{a^{k+1} - b^{k+1}}{a - b}\).`, T`Time shift: \(Z\{f(k - n)\} = z^{-n}F(z)\).`],
  trap: T`\(\cos\pi k = (-1)^k\). Spot this kind of disguise.` },
'm3.std': {
  idea: T`\(c^k\cos(\alpha k + \beta)\) is the real part of \(e^{i\beta}(ce^{i\alpha})^k\), so its transform comes from the single formula \(\dfrac{z}{z - a}\).`,
  feyn: T`Cosines are just shadows of spinning arrows. Write \(\cos\theta = \text{Re}\,e^{i\theta}\). Then \(c^k\cos(\alpha k + \beta)\) is the real part of a geometric sequence with ratio \(ce^{i\alpha}\). Transform that with \(\dfrac{z}{z - a}\), multiply top and bottom by the conjugate, and take the real part.`,
  ex: T`<b>A swing slowing down.</b> Each push the swing goes back and forth (the cosine) while shrinking (the \(c^k\) factor). Engineers transform exactly such damped oscillations when tuning car suspensions or audio filters.`,
  recipe: [T`Standard: \(Z\{c^k\cos\alpha k\} = \dfrac{z(z - c\cos\alpha)}{z^2 - 2cz\cos\alpha + c^2}\) and \(Z\{c^k\sin\alpha k\} = \dfrac{cz\sin\alpha}{z^2 - 2cz\cos\alpha + c^2}\).`, T`For a phase \(\beta\), expand: \(\cos(\alpha k + \beta) = \cos\alpha k\cos\beta - \sin\alpha k\sin\beta\).`, T`Combine: \(Z\{c^k\cos(\alpha k + \beta)\} = \dfrac{z\,[z\cos\beta - c\cos(\alpha - \beta)]}{z^2 - 2cz\cos\alpha + c^2}\).`, T`Similarly \(Z\{c^k\sin(\alpha k + \beta)\} = \dfrac{z\,[z\sin\beta + c\sin(\alpha - \beta)]}{z^2 - 2cz\cos\alpha + c^2}\). ROC \(|z| > |c|\).`],
  trap: T`Keep the angle in radians: \(\cos 3\) means 3 radians, not degrees.` },
'm3.inv': {
  idea: T`Inverse Z-transform: break \(F(z)\) into pieces that look like \(\dfrac{z}{z - a}\), and read each piece back as \(a^k\).`,
  feyn: T`It's un-mixing. Divide \(F(z)\) by z, split it into partial fractions, and multiply back by z. Each \(\dfrac{z}{z - a}\) is the "fingerprint" of \(a^k\). The ROC tells you which way each piece runs: outside the pole (\(|z| > |a|\)) it runs forward in time (k ≥ 0); inside the pole (\(|z| < |a|\)) it runs backward (k ≤ −1, with a minus sign).`,
  ex: T`<b>Splitting a restaurant bill.</b> The total (F) is known and you split it back into each person's share (the partial fractions). The ROC is like knowing who paid in advance and who pays later: same amounts, different direction in time.`,
  recipe: [T`Write \(\dfrac{F(z)}{z}\) and find its partial fractions with the cover-up rule.`, T`Multiply back by z: \(F(z) = \sum A_i\dfrac{z}{z - a_i}\) (a constant term gives \(A\,\delta(k)\)).`, T`For each pole: if the ROC is outside it (\(|z| > |a|\)), the piece is \(A\,a^k\) for k ≥ 0; if the ROC is inside it (\(|z| < |a|\)), the piece is \(-A\,a^k\) for k ≤ −1.`, T`Write f(k) piece by piece, and state the k-ranges.`],
  trap: T`The ROC decides causal vs anti-causal. Same F(z), different ROC, different answer.` },
'm3.roc2': {
  idea: T`The same \(F(z)\) gives a different sequence in each ROC: the ROC is part of the question, not decoration.`,
  feyn: T`Poles at 2 and 3 split the plane into three rings. In \(|z| < 2\) both pieces run backward in time; in \(2 < |z| < 3\) one runs forward and one backward (two-sided); in \(|z| > 3\) both run forward. Same partial fractions every time, only the directions change.`,
  ex: T`<b>Train timetable.</b> The same list of stations can be read forwards (morning train) or backwards (evening train). The ROC tells you which direction each line runs.`,
  recipe: [T`Partial fractions of \(F(z)/z\), once.`, T`List the poles by size, e.g. \(|1| < |3|\).`, T`For the asked ROC, mark each pole as "outside the ROC ring → k ≥ 0" or "inside → k ≤ −1, minus sign".`, T`Write f(k) for each part (i), (ii) separately.`],
  trap: T`\(|z| < \) smallest pole: everything is anti-causal (k ≤ −1), plus a \(\delta(k)\) term if \(F(z)/z\) has a pole at 0.` }
});
Object.assign(CH.A, {
'M23 Q6 a': T`Two pieces: the k ≥ 0 part converges for \(|z| > |a|\), the k < 0 part for \(|z| < |b|\). Both together give a ring.`,
'D23 Q1 c': T`Only negative k: put \(k = -n\), and you get a series in \(z/a\) that converges for \(|z| < |a|\).`,
'M24 Q1 c': T`The most basic pair in the whole module: a geometric series with ratio \(a/z\).`,
'D24 Q1 c': T`\(a^{-k} = (1/a)^k\): the same pair with \(1/a\) in place of a.`,
'M25 Q1 d': T`\(3^k\) is just \(a^k\) with \(a = 3\).`,
'D25 Q1 d': T`\(|k|\) means two-sided: \((1/3)^k\) for k ≥ 0 plus \(3^k\) for k < 0. Add the two transforms; the ROC is a ring.`,
'M22 Q1.5 (MCQ)': T`Delaying a signal by k steps means multiplying by \(z^{-k}\).`,
'D22 Q5 a': T`\(\cos\pi k = (-1)^k\), so it's the convolution of \((1/2)^k\) with \((-1)^k\): multiply the two transforms.`,
'M23 Q2 b': T`Convolution of \(4^k\) and \(5^k\): just multiply \(\dfrac{z}{z-4}\cdot\dfrac{z}{z-5}\).`,
'M25 Q3 b': T`Repeat of May 2023 Q2b.`,
'M22 Q2 C': T`Damped oscillation \(2^k\) times a cosine with a phase. Use the phase-shift formula with \(c = 2,\ \alpha = 3,\ \beta = 2\).`,
'D22 Q6 a': T`Same as May 2022. This one has come 3 times.`,
'D23 Q2 b': T`Frequency \(\pi/4\) and phase \(\alpha\) (symbol), with \(c = 1\).`,
'M24 Q6 b': T`Third time for \(2^k\cos(3k + 2)\).`,
'D24 Q2 b': T`Careful, the roles swap: frequency \(\alpha\) and phase \(\pi/4\).`,
'D25 Q3 b': T`The sine version of the famous \(2^k\cos(3k + 2)\).`,
'M22 Q1.6 (MCQ)': T`\(\dfrac{z^2}{(z-a)(z-b)} = \dfrac{z}{z-a}\cdot\dfrac{z}{z-b}\) is a product, so the answer is the convolution \(a^k * b^k\).`,
'M22 Q3 C': T`Poles 3 and −1; the ROC is between them, so the −1 piece runs forward and the 3 piece runs backward.`,
'M22 Q4 C': T`\(|z| > 2\) is outside both poles, so both pieces are causal.`,
'M24 Q4 b': T`Three poles. The ring \(3 < |z| < 4\) lies outside poles 2 and 3 (those pieces are causal, k ≥ 0) and inside pole 4 (that piece is anti-causal, k ≤ −1).`,
'M25 Q6 a': T`Ring between 2 and 3: the 2-piece runs forward and the 3-piece backward.`,
'D25 Q6 a': T`Repeat of May 2022 Q4C.`,
'D22 Q4 b': T`Same F(z) in two ROCs: everything backward for \(|z| < 1\), everything forward for \(|z| > 2\).`,
'M23 Q4 b': T`Poles 2 and 3: (i) \(|z| < 2\) both backward; (ii) the ring is two-sided.`,
'D23 Q4 a': T`Poles 1 and 3: (i) both backward; (ii) the 1-piece forward, the 3-piece backward.`,
'D24 Q4 a': T`Poles 2 and 3: (i) \(|z| < 2\) both backward; (ii) \(|z| > 3\) both forward.`
});
Object.assign(CH.F, {
'M23 Q6 a': T`\(F(z) = \dfrac{z}{z - a} + \dfrac{z}{b - z}\), ROC \(|a| < |z| < |b|\)`,
'D23 Q1 c': T`\(F(z) = \sum_{n\ge1}(z/a)^n = \dfrac{z}{a - z}\), ROC \(|z| < |a|\)`,
'M24 Q1 c': T`\(F(z) = \dfrac{z}{z - a}\), ROC \(|z| > |a|\)`,
'D24 Q1 c': T`\(F(z) = \dfrac{1}{1 - (az)^{-1}} = \dfrac{az}{az - 1}\), ROC \(|z| > \dfrac{1}{|a|}\)`,
'M25 Q1 d': T`\(F(z) = \dfrac{z}{z - 3}\), ROC \(|z| > 3\)`,
'D25 Q1 d': T`\(F(z) = \dfrac{3z}{3z - 1} + \dfrac{z}{3 - z}\), ROC \(\tfrac13 < |z| < 3\)`,
'M22 Q1.5 (MCQ)': T`\(Z\{x(n - k)\} = z^{-k}X(z)\)`,
'D22 Q5 a': T`\(Z\{f * g\} = \dfrac{z}{z - \frac12}\cdot\dfrac{z}{z + 1} = \dfrac{2z^2}{(2z - 1)(z + 1)}\), \(|z| > 1\); the sequence itself is \(f * g = \dfrac{2}{3}\left[\left(\tfrac12\right)^{k+1} - (-1)^{k+1}\right]\)`,
'M23 Q2 b': T`\(Z\{f * g\} = \dfrac{z^2}{(z - 4)(z - 5)}\), \(|z| > 5\); the sequence itself is \(f * g = 5^{k+1} - 4^{k+1}\)`,
'M25 Q3 b': T`\(Z\{f * g\} = \dfrac{z^2}{(z - 4)(z - 5)}\), \(|z| > 5\); the sequence itself is \(f * g = 5^{k+1} - 4^{k+1}\)`,
'M22 Q2 C': T`\(Z\{2^k\cos(3k + 2)\} = \dfrac{z\,(z\cos 2 - 2\cos 1)}{z^2 - 4z\cos 3 + 4}\), \(|z| > 2\)`,
'D22 Q6 a': T`\(Z\{2^k\cos(3k + 2)\} = \dfrac{z\,(z\cos 2 - 2\cos 1)}{z^2 - 4z\cos 3 + 4}\), \(|z| > 2\)`,
'M24 Q6 b': T`\(Z\{2^k\cos(3k + 2)\} = \dfrac{z\,(z\cos 2 - 2\cos 1)}{z^2 - 4z\cos 3 + 4}\), \(|z| > 2\)`,
'D25 Q3 b': T`\(Z\{2^k\sin(3k + 2)\} = \dfrac{z\,(z\sin 2 + 2\sin 1)}{z^2 - 4z\cos 3 + 4}\), \(|z| > 2\)`,
'D23 Q2 b': T`\(Z\{\cos(\tfrac{k\pi}{4} + \alpha)\} = \dfrac{z^2\cos\alpha - z\cos(\frac{\pi}{4} - \alpha)}{z^2 - \sqrt2\,z + 1}\), \(|z| > 1\)`,
'D24 Q2 b': T`\(Z\{\cos(\tfrac{\pi}{4} + k\alpha)\} = \dfrac{z^2\cos\frac{\pi}{4} - z\cos(\alpha - \frac{\pi}{4})}{z^2 - 2z\cos\alpha + 1}\), \(|z| > 1\)`,
'M22 Q1.6 (MCQ)': T`\(Z^{-1}\left[\dfrac{z^2}{(z-a)(z-b)}\right] = a^k * b^k = \dfrac{a^{k+1} - b^{k+1}}{a - b}\), \(k \ge 0\)`
});
})();
