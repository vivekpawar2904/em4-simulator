/* PYQ map — Module 4: Probability distributions and sampling theory */
(function () {
'use strict';
const { L, G, q, T } = window.PYQ;
const H = (lab, type, a, b) => L('m4-nor', { task: 'prob', mu: '68', sd: '4', N: '500', type, a, b: b || '' }, lab);
const heights = () => [H('(i) > 72', 'gt', '72'), H('(ii) < 62', 'lt', '62'), H('(iii) 65–71', 'between', '65', '71')];
PYQ.mods.m4 = { name: 'Probability and Sampling', concepts: [
{ key: 'rv', title: 'Random variables, mean and variance', calc: 'm4-poi',
  simple: T`A random variable gives a number to each outcome of an experiment, like goals in a match or runs off a ball. Discrete ones take separate values (use \(p(x)\)); continuous ones take any value in a range (use a density \(f(x)\)). Mean \(E(X) = \sum x\,p(x)\), variance \(= E(X^2) - [E(X)]^2\).`,
  real: T`<b>Cricket:</b> runs scored off one ball (0, 1, 2, 4, 6…) is a discrete random variable. A batter's strike rate is just 100 × its expected value per ball.`,
  industry: T`Insurance premiums and bank risk models (expected loss), A/B testing of app features, reliability engineering (expected time to failure), and game and lottery design.`,
  qs: [
    q('M22', 'Q1.1 (MCQ)', 2, T`X is Poisson with \(P(X=1) = P(X=2)\). Find \(E(X^2)\)`, { note: T`m = 2, so \(E(X^2) = \text{Var} + m^2 = 2 + 4 = 6\).`, loads: [L('m4-poi', { task: 'solve', a: '1', k: '1', b: '2' })] })
  ] },
{ key: 'poi', title: 'Poisson distribution', calc: 'm4-poi',
  simple: T`Poisson counts how many times a rare event happens in a fixed time or space when events occur independently at an average rate m: \(P(X = r) = \dfrac{e^{-m}m^r}{r!}\). Mean = variance = m. It's the limit of the binomial when n is large and p is small (m = np).`,
  real: T`<b>Football:</b> goals per match (about 2.5 on average) follow a Poisson distribution quite well. So do customers walking into a gym per minute, or typos per page.`,
  industry: T`Call-centre and server capacity planning (requests per second), defects per wafer in chip manufacturing, insurance claim counts, and packet-error models in networks.`,
  qs: [
    q('M22', 'Q1.7 (MCQ)', 2, T`X is Poisson with \(P(X=0) = 6P(X=3)\). Find the mean and variance`, { loads: [L('m4-poi', { task: 'solve', a: '0', k: '6', b: '3' })] }),
    q('M23', 'Q4 a', 6, T`Fit a Poisson distribution: deaths 0–4 with frequencies 123, 59, 14, 3, 1`, { loads: [L('m4-poi', { task: 'fit', xs: '0 1 2 3 4', fs: '123 59 14 3 1' })] }),
    q('D23', 'Q1 d', 5, T`Per-digit error probability p = 0.01: probability of more than 1 error in 10 received digits (Poisson)`, { note: 'm = np = 0.1; P(X > 1) = P(X ≥ 2).', loads: [L('m4-poi', { task: 'prob', m: '0.1', r: '2', kind: 'ge' })] }),
    q('D24', 'Q1 d', 5, T`X is Poisson with \(P(X=1) = 2P(X=2)\). Find the mean and variance`, { loads: [L('m4-poi', { task: 'solve', a: '1', k: '2', b: '2' })] })
  ] },
{ key: 'nor', title: 'Normal distribution', calc: 'm4-nor',
  simple: T`Many measurements bunch around the average in a bell shape. Turn any value into \(z = \dfrac{x - \mu}{\sigma}\) and read the area from the table. About 68% of values lie within 1σ of the mean, 95% within 2σ and 99.7% within 3σ. Mean = median = mode.`,
  real: T`<b>Athletes' heights and sprint reaction times</b> are roughly normal, and so is the weight of "1 kg" protein-powder packs from a filling machine. Kit makers use the curve to decide how many S, M and L jerseys to make.`,
  industry: T`Six Sigma quality control, standardised test scores (percentiles), measurement-error analysis in labs, and finance risk models.`,
  qs: [
    q('M22', 'Q1.8 (MCQ)', 2, T`In a normal distribution, how are the mean, median and mode related?`, { note: 'They are equal (the curve is symmetric).', loads: [G('c40', 'Open probability concepts')] }),
    q('M22', 'Q4 D', 5, T`Heights of 500 students: μ = 68 in, σ = 4 in. How many are (i) > 72, (ii) < 62, (iii) between 65 and 71?`, { rep: 'N-500', loads: heights() }),
    q('D22', 'Q6 b', 6, T`Heights of 500 students: μ = 68, σ = 4. How many are (i) > 72, (ii) < 62, (iii) between 65 and 71?`, { rep: 'N-500', loads: heights() }),
    q('M23', 'Q6 b', 6, T`Incomes of 10,000 people: μ = Rs 520, σ = Rs 60. Find the lowest income of the richest 500`, { loads: [L('m4-nor', { task: 'cut', mu: '520', sd: '60', N: '10000', side: 'top', gs: '500' })] }),
    q('D23', 'Q5 b', 6, T`Using the normal distribution, the probability of 55 heads in 100 tosses of a fair coin`, { note: 'μ = np = 50, σ = √(npq) = 5; with continuity correction P(54.5 < X < 55.5).', loads: [L('m4-nor', { task: 'prob', mu: '50', sd: '5', N: '', type: 'between', a: '54.5', b: '55.5' })] }),
    q('M24', 'Q3 c', 8, T`30% of students scored below 35 and 10% above 60. Find μ and σ`, { loads: [L('m4-nor', { task: 'inv', A: '35', pA: '30', B: '60', pB: '10' })] }),
    q('D24', 'Q5 b', 6, T`X normal with μ = 10, σ = 4: (i) \(P(5 \le X \le 18)\), (ii) \(P(X \le 12)\)`, { loads: [L('m4-nor', { task: 'prob', mu: '10', sd: '4', N: '', type: 'between', a: '5', b: '18' }, '(i)'), L('m4-nor', { task: 'prob', mu: '10', sd: '4', N: '', type: 'lt', a: '12', b: '' }, '(ii)')] }),
    q('M25', 'Q5 c', 8, T`Marks of 1000 students: μ = 70, σ = 5. How many (i) between 60 and 75, (ii) more than 75?`, { loads: [L('m4-nor', { task: 'prob', mu: '70', sd: '5', N: '1000', type: 'between', a: '60', b: '75' }, '(i) 60–75'), L('m4-nor', { task: 'prob', mu: '70', sd: '5', N: '1000', type: 'gt', a: '75', b: '' }, '(ii) > 75')] }),
    q('D25', 'Q5 c', 8, T`Heights of 500 students: μ = 68, σ = 4. How many are (i) > 72, (ii) < 62, (iii) between 65 and 71?`, { rep: 'N-500', loads: heights() })
  ] },
{ key: 'samp', title: 'Sampling theory and testing of hypotheses', calc: 'm4-t',
  simple: T`We rarely test everyone, so we test a sample and decide about the whole population. Write \(H_0\) (no difference) and \(H_1\), pick the level of significance (usually 5%), work out the test statistic and compare it with the table value. If it's bigger, reject \(H_0\). Type I error: rejecting a true \(H_0\). Type II error: accepting a false one.`,
  real: T`<b>Exit polls</b> ask a few thousand voters to predict millions of votes. A food-delivery app shows a new "Order" button to 5% of users and tests whether orders really went up before giving it to everyone.`,
  industry: T`A/B testing at app companies, clinical trials of new medicines, acceptance sampling in factories, and opinion polls.`,
  qs: [], note: 'Not asked as a separate theory question May 2022 – Dec 2025. Every t and χ² question below uses these steps, so write H₀, H₁, the level of significance and the conclusion each time.' },
{ key: 't', title: "Student's t-test (small samples)", calc: 'm4-t',
  simple: T`For a small sample (n < 30) with unknown σ, use \(t = \dfrac{\text{difference of means}}{\text{standard error}}\) with n − 1 degrees of freedom (two samples: \(n_1 + n_2 - 2\)). The paired t-test checks before/after on the same people using the differences d.`,
  real: T`<b>Gym test:</b> did a 6-week program raise the bench-press of 12 members? Compare each person's before and after with a paired t-test. Fun fact: the test was invented at the Guinness brewery to judge small batches of barley.`,
  industry: T`Drug and vaccine trials, quality checks on small production batches, sports-science studies, and small A/B experiments.`,
  qs: [
    q('M22', 'Q3 D', 5, T`Heights of 6 sailors: 63, 65, 68, 69, 71, 72; of 10 soldiers: 61, 62, 65, 66, 69, 69, 70, 71, 72, 73. Are the soldiers taller on average?`, { rep: 'T-sail', loads: [L('m4-t', { mode: 'two', d1: '61 62 65 66 69 69 70 71 72 73', d2: '63 65 68 69 71 72', tail: 'right', alpha: '0.05' }, 'soldiers vs sailors')] }),
    q('D22', 'Q1 d', 5, T`BP change of 12 patients after a drug: 5, 2, 8, −1, 3, 0, 6, −2, 1, 5, 0, 4. Does the drug increase BP?`, { rep: 'T-bp', loads: [L('m4-t', { mode: 'paired', d1: '5 2 8 -1 3 0 6 -2 1 5 0 4', tail: 'right', alpha: '0.05' })] }),
    q('M23', 'Q1 d', 5, T`Breaking strengths of 10 wires: 578, 572, 570, 568, 572, 570, 570, 572, 596, 584 kg. Can the mean be 577 kg?`, { loads: [L('m4-t', { mode: 'one', d1: '578 572 570 568 572 570 570 572 596 584', mu: '577', tail: 'two', alpha: '0.05' })] }),
    q('D23', 'Q4 b', 6, T`Marks of 12 students before and after coaching (Test I: 55, 60, 65, 75, 49, 25, 18, 30, 35, 51, 61, 72; Test II: 63, 70, 70, 81, 54, 29, 21, 38, 32, 50, 70, 80). Was the coaching effective?`, { note: 'Differences II − I: 8, 10, 5, 6, 5, 4, 3, 8, −3, −1, 9, 8.', loads: [L('m4-t', { mode: 'paired', d1: '8 10 5 6 5 4 3 8 -3 -1 9 8', tail: 'right', alpha: '0.05' })] }),
    q('M24', 'Q2 b', 6, T`Samples of size 9 and 7, means 196.42 and 198.82, sums of squared deviations 26.94 and 18.73. Same population?`, { rep: 'T-97', loads: [L('m4-t', { mode: 'twoS', n1: '9', x1: '196.42', s1: '26.94', n2: '7', x2: '198.82', s2: '18.73', div: 'ss', tail: 'two', alpha: '0.05' })] }),
    q('D24', 'Q4 b', 6, T`BP change of 12 patients after a drug: 5, 2, 8, −1, 3, 0, 6, −2, 1, 0, 4, 5. Does the drug increase BP?`, { rep: 'T-bp', loads: [L('m4-t', { mode: 'paired', d1: '5 2 8 -1 3 0 6 -2 1 0 4 5', tail: 'right', alpha: '0.05' })] }),
    q('M25', 'Q2 b', 6, T`Sailors vs soldiers heights (same data as May 2022). Are soldiers on average taller than sailors?`, { rep: 'T-sail', loads: [L('m4-t', { mode: 'two', d1: '61 62 65 66 69 69 70 71 72 73', d2: '63 65 68 69 71 72', tail: 'right', alpha: '0.05' }, 'soldiers vs sailors')] }),
    q('D25', 'Q2 b', 6, T`Samples of size 9 and 7, means 196.42 and 198.82, sums of squared deviations 26.94 and 18.73. Same population?`, { rep: 'T-97', loads: [L('m4-t', { mode: 'twoS', n1: '9', x1: '196.42', s1: '26.94', n2: '7', x2: '198.82', s2: '18.73', div: 'ss', tail: 'two', alpha: '0.05' })] })
  ] },
{ key: 'chi', title: 'Chi-square test (goodness of fit, independence)', calc: 'm4-chi',
  simple: T`Compare what you observed (O) with what you expected (E): \(\chi^2 = \sum \dfrac{(O - E)^2}{E}\). A big value means the data don't fit. Goodness of fit asks whether data follow a ratio or a uniform pattern (d.f. = classes − 1 − parameters estimated). Independence asks whether two attributes are linked (r × c table: d.f. = (r − 1)(c − 1)).`,
  real: T`<b>Is a die fair? Are accidents equally likely on every weekday?</b> Does a footballer score as often at home as away? Each one compares observed counts with expected counts.`,
  industry: T`Genetics (Mendel's 9:3:3:1 ratios), market research (is brand choice related to age group?), quality control (defects by shift), and cybersecurity (spotting non-random network traffic).`,
  qs: [
    q('M22', 'Q2 D', 5, T`Accidents on each day of a week: 13, 15, 9, 11, 12, 10, 14 (total 84). Uniformly distributed?`, { loads: [L('m4-chi', { mode: 'gof', obs: '13 15 9 11 12 10 14', emode: 'uniform', ev: '', par: '0', alpha: '0.05' })] }),
    q('D22', 'Q3 a', 6, T`Literates: 83 smokers, 57 non-smokers; illiterates: 45, 68. Is there a relation between literacy and smoking?`, { rep: 'C-lit', loads: [L('m4-chi', { mode: 'ind', tab: '83 57\n45 68', yates: 'no', alpha: '0.05' })] }),
    q('M23', 'Q3 a', 6, T`Beans in 4 groups, theory 9:3:3:1; observed 882, 313, 287, 118 of 1600. Does the experiment support the theory?`, { loads: [L('m4-chi', { mode: 'gof', obs: '882 313 287 118', emode: 'ratio', ev: '9 3 3 1', par: '0', alpha: '0.05' })] }),
    q('D23', 'Q6 b', 6, T`64 guinea pigs: 34 red, 10 black, 20 white; theory 9:3:4. Are the data consistent?`, { loads: [L('m4-chi', { mode: 'gof', obs: '34 10 20', emode: 'ratio', ev: '9 3 4', par: '0', alpha: '0.05' })] }),
    q('M24', 'Q6 a', 6, T`Car accidents per month for 10 months: 20, 17, 12, 6, 7, 15, 8, 5, 16, 14. Same rate every month?`, { loads: [L('m4-chi', { mode: 'gof', obs: '20 17 12 6 7 15 8 5 16 14', emode: 'uniform', ev: '', par: '0', alpha: '0.05' })] }),
    q('D24', 'Q6 b', 6, T`Literacy vs smoking (83, 57 / 45, 68). Is there a relation?`, { rep: 'C-lit', loads: [L('m4-chi', { mode: 'ind', tab: '83 57\n45 68', yates: 'no', alpha: '0.05' })] }),
    q('M25', 'Q4 b', 6, T`200 boys: 75 intelligent, of whom 40 had educated fathers; 90 of the unintelligent boys had uneducated fathers. Do educated fathers have intelligent boys?`, { note: 'Table used: intelligent 40 educated / 35 uneducated; unintelligent 35 educated / 90 uneducated (the usual textbook reading of this question).', loads: [L('m4-chi', { mode: 'ind', tab: '40 35\n35 90', yates: 'no', alpha: '0.05' })] }),
    q('D25', 'Q4 b', 6, T`A die thrown 132 times: faces 1–6 came 15, 20, 25, 15, 29, 28 times. Is the die unbiased?`, { loads: [L('m4-chi', { mode: 'gof', obs: '15 20 25 15 29 28', emode: 'uniform', ev: '', par: '0', alpha: '0.05' })] })
  ] },
{ key: 'z', title: 'Large-sample z-tests (means)', calc: 'm4-z',
  simple: T`For large samples (n ≥ 30) the sample mean is almost normal, so use \(z = \dfrac{\bar x - \mu}{\sigma/\sqrt n}\), or for two means \(z = \dfrac{\bar x_1 - \bar x_2}{\sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2}}\). Compare |z| with 1.96 (5%, two-tailed) or 2.58 (1%).`,
  real: T`<b>A bottling plant</b> checks whether 64 bottles really average 500 ml. A fitness app checks whether 1,000 users' average daily steps changed after a new feature.`,
  industry: T`Process control in manufacturing, large-scale A/B testing, and survey and census analysis.`,
  qs: [], note: 'No z-test question appeared May 2022 – Dec 2025 (every hypothesis test asked was t or χ²). It is still in the syllabus, so learn the formula.' }
] };
})();
