# Engineering Mathematics-IV Simulator

Interactive, step-by-step revision site for **Mumbai University S.E. Information Technology, Semester IV, Rev-2019 'C' scheme — Engineering Mathematics-IV (ITC401, paper 41021)**.

Live: https://vivekpawar2904.github.io/em4-simulator/

Modules: matrices (eigen, Cayley–Hamilton, diagonalisation), complex integration (line integrals, residues, Laurent series), Z-transform, probability & sampling (Poisson, normal, t, χ²), linear programming (simplex/Big-M, dual, dual simplex, basic solutions), non-linear programming (Lagrange, Kuhn–Tucker).

## Explained simply + PYQ map

Every module tab opens with a **PYQ map**: each concept, how many times it was asked, in how many of the 8 papers, typical marks and a priority (Must do / High / Medium / Low / Not asked yet), plus a list of repeated questions.

Every concept then has:

- **In simple words**: a short, jargon-free explanation.
- **Real-life example**: an everyday, sports or engineering/IT example, and where it is used in industry.
- **Asked in PYQs**: every question from the MU papers May 2022 – Dec 2025 (paper, question number, marks, short statement, a "Repeated N×" badge), each with a button that opens the matching calculator prefilled with that question.

The data lives in `assets/pyq-data.js` and `assets/pyq-m1.js` … `pyq-m6.js`; rendering is in `assets/pyq-ui.js`. The May 2026 paper was not available.

Static HTML/CSS/JS, no build step. Maths rendered with KaTeX (CDN).
