/* PYQ map — Module 3: Z-transform */
(function () {
'use strict';
const { L, G, q, T } = window.PYQ;
PYQ.mods.m3 = { name: 'Z-Transform', concepts: [
{ key: 'def', title: 'Definition of the Z-transform and the ROC', calc: 'm3-fwd',
  simple: T`The Z-transform packs a whole list of numbers \(x(0), x(1), x(2), \ldots\) into one function \(X(z) = \sum x(k)z^{-k}\). The ROC (region of convergence) is the set of z where that infinite sum actually adds up. It's always a ring: \(|z| > r\) (right-sided), \(|z| < R\) (left-sided) or \(r < |z| < R\) (two-sided).`,
  real: T`<b>Your fitness band:</b> daily step counts form a sequence. Packing it into X(z) lets software turn "average the last 7 days" into a simple multiplication, the same way phones filter sound.`,
  industry: T`Digital filters in phones and earbuds, audio equalisers, ECG and EEG cleaning in hospitals, and motor-drive and drone controllers on microcontrollers. A filter is stable only if its ROC contains the unit circle.`,
  qs: [
    q('M23', 'Q6 a', 6, T`Z-transform of \(f(k) = b^k\) for \(k < 0\) and \(a^k\) for \(k \ge 0\)`, { note: T`Answer \(\dfrac{z}{z-a} + \dfrac{z}{b-z}\), ROC \(|a| < |z| < |b|\). The calculator uses a = 2, b = 3 as sample numbers.`, loads: [L('m3-fwd', { kind: 'two', a: '2', b: '3' })] }),
    q('D23', 'Q1 c', 5, T`Z-transform of \(f(k) = a^k,\ k < 0\)`, { note: T`Answer \(\dfrac{z}{a - z}\), ROC \(|z| < |a|\). The calculator uses a = 2.`, loads: [L('m3-fwd', { kind: 'aneg', a: '2' })] }),
    q('M24', 'Q1 c', 5, T`Z-transform of \(f(k) = a^k,\ k \ge 0\)`, { note: T`Answer \(\dfrac{z}{z-a}\), \(|z| > |a|\). The calculator uses a = 2.`, loads: [L('m3-fwd', { kind: 'ak', a: '2' })] }),
    q('D24', 'Q1 c', 5, T`Z-transform of \(f(k) = a^{-k},\ k \ge 0\)`, { note: T`Answer \(\dfrac{az}{az - 1}\), \(|z| > 1/|a|\). The calculator uses a = 2.`, loads: [L('m3-fwd', { kind: 'ainv', a: '2' })] }),
    q('M25', 'Q1 d', 5, T`Z-transform of \(f(k) = 3^k,\ k \ge 0\)`, { loads: [L('m3-fwd', { kind: 'ak', a: '3' })] }),
    q('D25', 'Q1 d', 5, T`Z-transform of \(f(k) = (1/3)^{|k|}\) (all k)`, { loads: [L('m3-fwd', { kind: 'aabs', a: '1/3' })] })
  ] },
{ key: 'props', title: 'Properties (linearity, shifting, change of scale, convolution)', calc: 'm3-conv',
  simple: T`Properties are shortcuts so you don't sum a series every time. Linearity: transform term by term. Shifting: a delay of n multiplies by \(z^{-n}\). Change of scale: \(a^kf(k) \to F(z/a)\). Multiplication by k: \(-z\frac{d}{dz}F(z)\). Convolution: \(Z\{f * g\} = F(z)\,G(z)\).`,
  real: T`<b>Echo on a video call:</b> a delayed copy x(k − n) is just \(z^{-n}X(z)\), and the room's effect on your voice (a convolution) becomes a plain multiplication. Echo cancellers in video-call apps model it this way.`,
  industry: T`Echo cancellation, FIR and IIR filter implementation, audio reverb effects, image blurring and sharpening (2-D convolution), and convolution layers in deep learning.`,
  qs: [
    q('M22', 'Q1.5 (MCQ)', 2, T`Time-shifting property: if \(Z\{x(n)\} = X(z)\), then \(Z\{x(n-k)\} = ?\)`, { note: T`\(z^{-k}X(z)\).`, loads: [G('c30', 'Open Z-transform concepts')] }),
    q('D22', 'Q5 a', 6, T`\(Z\{f(k) * g(k)\}\) for \(f(k) = (1/2)^k,\ g(k) = \cos \pi k\)`, { note: T`\(\cos\pi k = (-1)^k\).`, loads: [L('m3-conv', { a: '1/2', b: '-1' })] }),
    q('M23', 'Q2 b', 6, T`\(Z\{f(k) * g(k)\}\) for \(f(k) = 4^kU(k),\ g(k) = 5^kU(k)\)`, { rep: 'Z-45', loads: [L('m3-conv', { a: '4', b: '5' })] }),
    q('M25', 'Q3 b', 6, T`\(Z\{f(k) * g(k)\}\) for \(f(k) = 4^kU(k),\ g(k) = 5^kU(k)\)`, { rep: 'Z-45', loads: [L('m3-conv', { a: '4', b: '5' })] })
  ] },
{ key: 'std', title: 'Standard Z-transforms (aᵏ, cos αk, sin αk, …)', calc: 'm3-fwd',
  simple: T`A small table covers most questions: \(a^k \to \frac{z}{z-a}\), \(ka^k \to \frac{az}{(z-a)^2}\), \(\cos\alpha k \to \frac{z(z - \cos\alpha)}{z^2 - 2z\cos\alpha + 1}\), \(\sin\alpha k \to \frac{z\sin\alpha}{z^2 - 2z\cos\alpha + 1}\). For \(c^k\cos(\alpha k + \beta)\), expand with the compound-angle formula, then replace z by z/c.`,
  real: T`<b>A synthesizer note or a phone keypad tone:</b> a digital oscillator produces \(\cos(\alpha k)\) sample by sample. Its Z-transform is exactly the second-order filter that generates the tone, and the same formula is used to detect keypad (DTMF) tones.`,
  industry: T`Tone generation and detection in telephony (DTMF, Goertzel algorithm), music synthesizers, software-defined radio, and vibration analysis.`,
  qs: [
    q('M22', 'Q2 C', 5, T`\(Z\{2^k\cos(3k + 2)\},\ k \ge 0\)`, { rep: 'Z-2cos', loads: [L('m3-fwd', { kind: 'ccos', c: '2', alpha: '3', beta: '2' })] }),
    q('D22', 'Q6 a', 6, T`\(Z\{2^k\cos(3k + 2)\},\ k \ge 0\)`, { rep: 'Z-2cos', loads: [L('m3-fwd', { kind: 'ccos', c: '2', alpha: '3', beta: '2' })] }),
    q('D23', 'Q2 b', 6, T`\(Z\{\cos(\tfrac{k\pi}{4} + \alpha)\},\ k \ge 0\)`, { note: T`Answer \(\dfrac{z^2\cos\alpha - z\cos(\frac{\pi}{4} - \alpha)}{z^2 - \sqrt2 z + 1}\), \(|z| > 1\). The calculator uses α = 0.5 as a sample.`, loads: [L('m3-fwd', { kind: 'ccos', c: '1', alpha: 'pi/4', beta: '0.5' })] }),
    q('M24', 'Q6 b', 6, T`\(Z\{2^k\cos(3k + 2)\},\ k \ge 0\)`, { rep: 'Z-2cos', loads: [L('m3-fwd', { kind: 'ccos', c: '2', alpha: '3', beta: '2' })] }),
    q('D24', 'Q2 b', 6, T`\(Z\{\cos(\tfrac{\pi}{4} + k\alpha)\},\ k \ge 0\)`, { note: T`Answer \(\dfrac{z^2\cos\frac{\pi}{4} - z\cos(\alpha - \frac{\pi}{4})}{z^2 - 2z\cos\alpha + 1}\), \(|z| > 1\). The calculator uses α = 0.5 as a sample.`, loads: [L('m3-fwd', { kind: 'ccos', c: '1', alpha: '0.5', beta: 'pi/4' })] }),
    q('D25', 'Q3 b', 6, T`\(Z\{2^k\sin(3k + 2)\},\ k \ge 0\)`, { loads: [L('m3-fwd', { kind: 'csin', c: '2', alpha: '3', beta: '2' })] })
  ] },
{ key: 'inv', title: 'Inverse Z-transform (partial fractions, residues, convolution)', calc: 'm3-inv',
  simple: T`This goes back from X(z) to the sequence. The easy route: split \(\dfrac{X(z)}{z}\) into partial fractions, multiply back by z, and use \(\dfrac{z}{z-a} \leftrightarrow a^k\). Other routes: add up the residues of \(X(z)z^{k-1}\), or, if X is a product \(F(z)G(z)\), convolve f and g.`,
  real: T`<b>A savings account or loan EMI:</b> the balance follows a rule like \(x(k) = 1.01\,x(k-1) + \text{deposit}\). Taking Z-transforms, solving for X(z) and inverting gives a direct formula for the balance in month k.`,
  industry: T`Impulse responses of digital filters, solving difference equations in control software, and finance or inventory recurrence models.`,
  qs: [
    q('M22', 'Q1.6 (MCQ)', 2, T`\(Z^{-1}\left[\dfrac{z^2}{(z-a)(z-b)}\right]\)`, { note: T`By convolution, \(a^k * b^k = \dfrac{a^{k+1} - b^{k+1}}{a - b}\). The calculator uses a = 2, b = 3.`, loads: [L('m3-conv', { a: '2', b: '3' })] }),
    q('M22', 'Q3 C', 5, T`Inverse of \(\dfrac{z + 2}{z^2 - 2z - 3}\), \(1 < |z| < 3\)`, { loads: [L('m3-inv', { num: '1 2', poles: '3, -1', K: '1', roc: '1' })] }),
    q('M22', 'Q4 C', 5, T`Inverse of \(\dfrac{z}{(z-1)(z-2)}\), \(|z| > 2\)`, { rep: 'IZ-z12', loads: [L('m3-inv', { num: '1 0', poles: '1, 2', K: '1', roc: '2' })] }),
    q('M24', 'Q4 b', 6, T`Inverse of \(\dfrac{3z^2 - 18z + 26}{(z-2)(z-3)(z-4)}\), \(3 < |z| < 4\)`, { loads: [L('m3-inv', { num: '3 -18 26', poles: '2, 3, 4', K: '1', roc: '2' })] }),
    q('M25', 'Q6 a', 6, T`Inverse of \(\dfrac{1}{(z-3)(z-2)}\), \(2 < |z| < 3\)`, { rep: 'IZ-23', loads: [L('m3-inv', { num: '1', poles: '2, 3', K: '1', roc: '1' })] }),
    q('D25', 'Q6 a', 6, T`Inverse of \(\dfrac{z}{(z-1)(z-2)}\), \(|z| > 2\)`, { rep: 'IZ-z12', loads: [L('m3-inv', { num: '1 0', poles: '1, 2', K: '1', roc: '2' })] })
  ] },
{ key: 'roc2', title: 'Same X(z), different ROCs (two-ROC questions)', calc: 'm3-inv',
  simple: T`One X(z) can stand for different sequences, and the ROC decides which. Poles inside the ROC's inner circle give right-sided terms (\(a^k\), k ≥ 0). Poles outside its outer circle give left-sided terms (\(-a^k\), k ≤ −1). So \(|z| < 2\), \(2 < |z| < 3\) and \(|z| > 3\) each give a different answer.`,
  real: T`<b>Live call vs recorded video:</b> a live-call filter can only use past samples (causal, \(|z| > r\)). Video-stabilisation software works on a recorded clip, so it can also use "future" frames (two-sided ROC). Same formula, different ROC, different filter.`,
  industry: T`Real-time vs offline signal processing, stability checks (a filter is stable when its ROC includes \(|z| = 1\)), and image processing, where non-causal filters are normal.`,
  qs: [
    q('D22', 'Q4 b', 6, T`Inverse of \(\dfrac{1}{z^2 - 3z + 2}\) for (i) \(|z| < 1\), (ii) \(|z| > 2\)`, { loads: [L('m3-inv', { num: '1', poles: '1, 2', K: '1', roc: '0' }, '(i) |z| < 1'), L('m3-inv', { num: '1', poles: '1, 2', K: '1', roc: '2' }, '(ii) |z| > 2')] }),
    q('M23', 'Q4 b', 6, T`Inverse of \(\dfrac{1}{(z-2)(z-3)}\) for (i) \(|z| < 2\), (ii) \(2 < |z| < 3\)`, { rep: 'IZ-23', loads: [L('m3-inv', { num: '1', poles: '2, 3', K: '1', roc: '0' }, '(i) |z| < 2'), L('m3-inv', { num: '1', poles: '2, 3', K: '1', roc: '1' }, '(ii) 2 < |z| < 3')] }),
    q('D23', 'Q4 a', 6, T`Inverse of \(\dfrac{1}{(z-1)(z-3)}\) for (i) \(|z| < 1\), (ii) \(1 < |z| < 3\)`, { loads: [L('m3-inv', { num: '1', poles: '1, 3', K: '1', roc: '0' }, '(i) |z| < 1'), L('m3-inv', { num: '1', poles: '1, 3', K: '1', roc: '1' }, '(ii) 1 < |z| < 3')] }),
    q('D24', 'Q4 a', 6, T`Inverse of \(\dfrac{1}{(z-2)(z-3)}\) for (i) \(|z| < 2\), (ii) \(|z| > 3\)`, { rep: 'IZ-23', loads: [L('m3-inv', { num: '1', poles: '2, 3', K: '1', roc: '0' }, '(i) |z| < 2'), L('m3-inv', { num: '1', poles: '2, 3', K: '1', roc: '2' }, '(ii) |z| > 3')] })
  ] }
] };
})();
