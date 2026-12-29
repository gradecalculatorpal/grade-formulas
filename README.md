# grade-formulas

Small, dependency-free JavaScript helpers for common US grade math: percent to letter grade, letter to GPA, weighted averages and the score you need on a final exam.

These are the same scales and formulas used by the free calculators at [Grade Calculator Pal](https://gradecalculatorpal.com/).

## Usage

```js
const g = require('./grade-formulas');

g.percentToLetter(87);                       // 'B+' (plus/minus scale)
g.percentToLetter(87, g.SCALES.tenPoint);    // 'B'
g.percentToLetter(87, g.SCALES.sevenPoint);  // 'B'
g.letterToGpa('B+');                         // 3.3
g.percentFromPoints(43, 50);                 // 86
g.weightedAverage([
  { score: 92, weight: 40 },
  { score: 85, weight: 60 }
]);                                          // 87.8
g.finalExamNeeded(84, 90, 20);               // 114 (not reachable)
g.pointsToNextLetter(88);                    // { letter: 'A-', min: 90, needed: 2 }
```

## Formulas

| What | Formula |
| --- | --- |
| Percent | earned / possible × 100 |
| Weighted average | Σ(score × weight) / Σ(weight) |
| Final exam needed | (target − current × (1 − w)) / w, where w = final weight / 100 |

## Grading scales

| Letter | Plus/minus | 10-point | 7-point | GPA |
| --- | --- | --- | --- | --- |
| A+ | 97–100 | – | – | 4.0 |
| A | 93–96 | 90–100 | 93–100 | 4.0 |
| A- | 90–92 | – | – | 3.7 |
| B+ | 87–89 | – | – | 3.3 |
| B | 83–86 | 80–89 | 85–92 | 3.0 |
| B- | 80–82 | – | – | 2.7 |
| C+ | 77–79 | – | – | 2.3 |
| C | 73–76 | 70–79 | 77–84 | 2.0 |
| C- | 70–72 | – | – | 1.7 |
| D+ | 67–69 | – | – | 1.3 |
| D | 63–66 | 60–69 | 70–76 | 1.0 |
| D- | 60–62 | – | – | 0.7 |
| F | below 60 | below 60 | below 70 | 0.0 |

GPA values follow the College Board 4.0 conversion. Schools set their own scales, so the syllabus always has the final word.

## Online calculators

If you just want the answer without code:

- [Grade Calculator](https://gradecalculatorpal.com/)
- [Final Grade Calculator](https://gradecalculatorpal.com/final-grade-calculator/)
- [Weighted Grade Calculator](https://gradecalculatorpal.com/weighted-grade-calculator/)
- [Grading Scale](https://gradecalculatorpal.com/grading-scale/)

## License

MIT
