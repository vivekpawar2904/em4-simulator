/* EM-4 Simulator — concept explanations, real-life examples and past-paper (PYQ) map.
   Papers read from the 8 MU IT Sem-IV (Rev-2019 C) question papers May 2022 – Dec 2025 (May 2026 not available).
   May 2022 was the online pattern: Q1 = ten 2-mark MCQs, Q2–Q4 = 5-mark questions. */
(function () {
'use strict';
const T = String.raw;
const PY = window.PYQ = { papers: { M22: 'May 2022', D22: 'Dec 2022', M23: 'May 2023', D23: 'Dec 2023', M24: 'May 2024', D24: 'Dec 2024', M25: 'May 2025', D25: 'Dec 2025' } };
const L = (id, v, label) => ({ id, v, label });            // prefill + run a calculator
const G = (go, label) => ({ go, label });                  // just jump to a card
const q = (p, n, m, t, o) => Object.assign({ p, n, m, t }, o || {});
PY.mods = {};
PY.L = L; PY.G = G; PY.q = q; PY.T = T;
})();
