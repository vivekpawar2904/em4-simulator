/* Feynman cheat sheet — Module 4 text */
(function () {
'use strict';
const T = String.raw;
const CH = window.CHEAT = window.CHEAT || { C: {}, A: {}, F: {}, S: {} };
Object.assign(CH.C, {
'm4.rv': {
  idea: T`A random variable turns each outcome into a number; its mean is the long-run average, and its variance measures how spread out the values are.`,
  feyn: T`Play the same game thousands of times and average the scores: that's the mean \(E(X) = \sum x\,p(x)\). Variance is the average squared distance from that mean: \(E(X^2) - [E(X)]^2\). Flip it around and you get \(E(X^2) = \text{Var} + \text{mean}^2\).`,
  ex: T`<b>Runs off a ball in cricket.</b> Over a season, a batter's average runs per ball is the mean, and how wildly it swings between dots and sixes is the variance.`,
  recipe: [T`Identify the distribution, or the table of \(x\) and \(p(x)\).`, T`Mean = \(\sum x\,p(x)\); for Poisson, mean = variance = m.`, T`\(E(X^2) = \text{Var}(X) + [E(X)]^2\).`],
  trap: T`\(E(X^2)\) is not \([E(X)]^2\); the difference is exactly the variance.` },
'm4.poi': {
  idea: T`Poisson counts rare, independent events in a fixed window: \(P(X = r) = \dfrac{e^{-m}m^r}{r!}\), and mean = variance = m.`,
  feyn: T`If something happens on average m times per hour, but at random moments, Poisson tells you the chance of seeing exactly 0, 1, 2… of them. It is the binomial distribution when there are many tries (n large) but each one rarely succeeds (p small), with \(m = np\).`,
  ex: T`<b>Goals in a football match</b> (about 2.5 per game), <b>customers walking into a gym per minute</b>, or <b>typos per page</b>: all rare, random and independent, so all roughly Poisson.`,
  recipe: [T`Find m: given directly, or \(m = np\), or m = the mean of the data (for fitting).`, T`"\(P(X = a) = k\,P(X = b)\)": write both sides with the formula, cancel \(e^{-m}\), and solve for m.`, T`"More than 1" means \(1 - P(0) - P(1)\).`, T`Fitting: the expected frequency is \(N\cdot P(r)\); use \(P(r) = \dfrac{m}{r}P(r - 1)\) to go from one value to the next quickly.`],
  trap: T`"At least 2" = "more than 1" = \(1 - P(0) - P(1)\).` },
'm4.nor': {
  idea: T`The normal curve is the bell shape that many measurements follow. Change any value to a z-score \(z = \dfrac{x - \mu}{\sigma}\), then read the area (= probability) from the table.`,
  feyn: T`Most people are near average height, few are very tall or very short, and the shape is a symmetric bell. The z-score says how many "standard steps" (\(\sigma\)) a value is from the middle. The table gives the area between the middle and z; the total on each side is 0.5. Multiply a probability by N to get "how many".`,
  ex: T`<b>Class heights or exam marks.</b> With mean 68 in and σ = 4 in, a 72-inch student is exactly 1 step above average, so about 16% of the class is taller. Companies set the cut-off for the "top 5%" in an exam the same way.`,
  recipe: [T`Convert: \(z = (x - \mu)/\sigma\).`, T`Read \(A(z)\) = area from 0 to z in the table.`, T`Right tail: \(0.5 - A(z)\); left tail: \(0.5 - A(|z|)\); between two values on opposite sides of the mean: \(A(z_1) + A(z_2)\); on the same side: subtract the areas.`, T`Count = N × probability. Reverse question (percentages given): read z from the table and solve \(x = \mu + z\sigma\).`],
  trap: T`For a binomial count (coin tosses), use \(\mu = np\), \(\sigma = \sqrt{npq}\), and the continuity correction ±0.5.` },
'm4.t': {
  idea: T`The t-test asks: is the difference between my sample average and what I expected bigger than random luck would explain, given a small sample?`,
  feyn: T`Small samples are noisy. The t-value is (difference you see) ÷ (noise you'd expect), so a t of 3 means "3 times bigger than the usual noise". Compare it with the table value for your degrees of freedom: if your t is bigger, the difference is real (reject \(H_0\)); if smaller, it could be luck (accept \(H_0\)).`,
  ex: T`<b>Protein shake test.</b> 12 gym-goers track their bench press before and after a new supplement. Is the average gain real or just good days? A paired t-test on the 12 differences answers that. Pharma companies use exactly this for drug trials.`,
  recipe: [T`Pick the test: one sample (\(\bar x\) vs μ), two samples (two groups), or paired (before/after on the same people: use the differences d).`, T`Compute \(\bar x\) and \(S = \sqrt{\dfrac{\sum(x - \bar x)^2}{n - 1}}\). For two samples, pool them: \(S^2 = \dfrac{\sum_1 + \sum_2}{n_1 + n_2 - 2}\).`, T`\(t = \dfrac{\bar x - \mu}{S/\sqrt n}\), or \(t = \dfrac{\bar x_1 - \bar x_2}{S\sqrt{1/n_1 + 1/n_2}}\), or \(t = \dfrac{\bar d}{S_d/\sqrt n}\).`, T`d.f. = n − 1 (one sample / paired) or \(n_1 + n_2 - 2\). Use a one-tail table value for "increase / taller", a two-tail one for "differ". If \(|t|\) > table value, reject \(H_0\).`],
  trap: T`"Does X increase…?" means a one-tailed test, so use the 5% one-tail value (e.g. 1.796 for 11 d.f., not 2.201).` },
'm4.chi': {
  idea: T`Chi-square compares what you observed (O) with what a theory expects (E): \(\chi^2 = \sum\dfrac{(O - E)^2}{E}\). Big \(\chi^2\) means the theory doesn't fit.`,
  feyn: T`For every box, square the surprise (\(O - E\)) and scale it by what you expected. Add the boxes up. If the total is larger than the table value, the data are too far from the theory to be luck. Goodness of fit tests one theory; independence tests whether two traits are linked, with \(E = \dfrac{\text{row total} \times \text{column total}}{\text{grand total}}\).`,
  ex: T`<b>Is a die fair? Are accidents equally likely every weekday?</b> If a footballer scores as often at home as away, the counts should match the expected counts. Genetics labs use it for Mendel's 9:3:3:1 ratios, and factories use it for defect counts.`,
  recipe: [T`State \(H_0\) (uniform / the given ratio / no relation).`, T`Expected: uniform means total ÷ number of classes; a ratio means total × share; a 2×2 table means row total × column total ÷ N.`, T`\(\chi^2 = \sum (O - E)^2/E\).`, T`d.f. = classes − 1 (fit) or (r − 1)(c − 1) (table). If \(\chi^2\) < table value at 5%, accept \(H_0\); otherwise reject it.`],
  trap: T`For a 2×2 table, d.f. = 1 (table value 3.841). For a fit to a given ratio, d.f. = k − 1.` }
});
Object.assign(CH.A, {
'M22 Q1.1 (MCQ)': T`Find m from the equal probabilities, then use \(E(X^2) = \text{Var} + \text{mean}^2\).`,
'M22 Q1.7 (MCQ)': T`\(P(0) = 6P(3)\) means \(1 = 6\cdot\dfrac{m^3}{6}\), so \(m = 1\).`,
'M23 Q4 a': T`200 observations of a rare count (deaths 0–4): m = the mean of the data, then the expected frequency N·P(r) for each r.`,
'D23 Q1 d': T`Rare errors in many digits is Poisson with m = np = 10 × 0.01 = 0.1.`,
'D24 Q1 d': T`\(P(1) = 2P(2)\) means \(m = 2\cdot\dfrac{m^2}{2}\), so \(m = 1\).`,
'M22 Q1.8 (MCQ)': T`The bell is perfectly symmetric, so its centre is the average, the middle value and the most common value all at once.`,
'M22 Q4 D': T`Each height becomes "how many σ-steps from 68", then area × 500 students.`,
'D22 Q6 b': T`Same heights question as May 2022 (asked 3 times).`,
'M23 Q6 b': T`"Richest 500 of 10,000" is the top 5%. Find the z that leaves 5% in the right tail (1.645), then x = μ + zσ.`,
'D23 Q5 b': T`100 tosses is approximately normal with μ = 50 and σ = 5. "Exactly 55" becomes 54.5 to 55.5 (continuity correction).`,
'M24 Q3 c': T`Reverse problem: the two percentages give two z-values and two equations in μ and σ.`,
'D24 Q5 b': T`Plain probabilities: convert 5, 18 and 12 to z-scores.`,
'M25 Q5 c': T`Marks: z = (60 − 70)/5 = −2 and (75 − 70)/5 = 1; multiply the areas by 1000.`,
'D25 Q5 c': T`Third time for the 500 heights.`,
'M22 Q3 D': T`Two independent groups, so a two-sample t-test. "Taller" makes it one-tailed.`,
'D22 Q1 d': T`Same patients before and after, so a paired t-test on the BP changes. "Increase" makes it one-tailed.`,
'M23 Q1 d': T`One sample vs a claimed mean of 577; "can it be" means two-tailed.`,
'D23 Q4 b': T`Same students before and after coaching, so a paired t-test on the differences.`,
'M24 Q2 b': T`Only summaries are given (n, mean, sum of squares). Pool them for S, then do a two-sample t-test (two-tailed).`,
'D24 Q4 b': T`The BP data again (same numbers, different order), so the same t.`,
'M25 Q2 b': T`The sailors vs soldiers data again.`,
'D25 Q2 b': T`Same as May 2024 Q2b.`,
'M22 Q2 D': T`If accidents don't care about the day, each day expects 84/7 = 12.`,
'D22 Q3 a': T`A 2×2 table, literacy × smoking: test for independence.`,
'M23 Q3 a': T`Mendel's peas: expected = 1600 × 9/16, 3/16, 3/16, 1/16.`,
'D23 Q6 b': T`Expected = 64 × 9/16, 3/16, 4/16.`,
'M24 Q6 a': T`Same rate every month means each month expects 120/10 = 12.`,
'D24 Q6 b': T`Repeat of Dec 2022 Q3a.`,
'M25 Q4 b': T`Build the 2×2 table (intelligence × father's education) from the words first, then test for independence.`,
'D25 Q4 b': T`A fair die expects 132/6 = 22 for each face.`
});
Object.assign(CH.F, {
'M22 Q1.1 (MCQ)': T`\(P(1) = P(2)\) gives \(m = 2\); \(E(X^2) = \text{Var} + m^2 = 2 + 4 = 6\)`,
'M22 Q1.8 (MCQ)': T`Mean = Median = Mode`,
'M24 Q3 c': T`\(\mu \approx 42.26\), \(\sigma \approx 13.84\) (from \(z_1 = -0.5244\) for 30% below 35, \(z_2 = 1.2816\) for 10% above 60)`
});
})();
