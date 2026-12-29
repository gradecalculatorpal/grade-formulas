/**
 * grade-formulas.js
 * Small, dependency-free helpers for common US grade math.
 * The same scales and formulas power the free calculators at
 * https://gradecalculatorpal.com/
 *
 * MIT License. Schools set their own scales, so always check the syllabus.
 */

// Grading scales as [letter, minimum percent], highest first.
const SCALES = {
  // Plus/minus scale used by many US high schools and colleges
  plusMinus: [
    ['A+', 97], ['A', 93], ['A-', 90], ['B+', 87], ['B', 83], ['B-', 80],
    ['C+', 77], ['C', 73], ['C-', 70], ['D+', 67], ['D', 63], ['D-', 60]
  ],
  // Standard 10-point scale
  tenPoint: [['A', 90], ['B', 80], ['C', 70], ['D', 60]],
  // 7-point scale used by some districts
  sevenPoint: [['A', 93], ['B', 85], ['C', 77], ['D', 70]]
};

// Unweighted 4.0 GPA points (College Board conversion).
const GPA_POINTS = {
  'A+': 4.0, 'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'D-': 0.7, 'F': 0.0
};

/** Percent (0-100) to letter grade on a given scale. */
function percentToLetter(percent, scale = SCALES.plusMinus) {
  for (const [letter, min] of scale) {
    if (percent >= min) return letter;
  }
  return 'F';
}

/** Letter grade to 4.0 GPA points. */
function letterToGpa(letter) {
  return GPA_POINTS[letter] ?? null;
}

/** Points earned out of points possible, as a percent. */
function percentFromPoints(earned, possible) {
  if (possible <= 0) throw new Error('possible must be greater than 0');
  return (earned / possible) * 100;
}

/**
 * Weighted average of categories.
 * items: [{ score: 92, weight: 40 }, { score: 85, weight: 60 }]
 * Weights do not need to add up to 100.
 */
function weightedAverage(items) {
  const totalWeight = items.reduce((s, i) => s + i.weight, 0);
  if (totalWeight <= 0) throw new Error('total weight must be greater than 0');
  return items.reduce((s, i) => s + i.score * i.weight, 0) / totalWeight;
}

/**
 * Score needed on the final exam to reach a target course grade.
 * current: current grade in percent, target: wanted grade in percent,
 * finalWeight: final exam weight in percent (e.g. 20).
 */
function finalExamNeeded(current, target, finalWeight) {
  const w = finalWeight / 100;
  if (w <= 0 || w > 1) throw new Error('finalWeight must be between 0 and 100');
  return +((target - current * (1 - w)) / w).toFixed(2);
}

/** Points still needed to reach the next letter on a scale (null at the top). */
function pointsToNextLetter(percent, scale = SCALES.plusMinus) {
  let next = null;
  for (const [letter, min] of scale) {
    if (min > percent) next = { letter, min, needed: +(min - percent).toFixed(2) };
  }
  return next;
}

module.exports = {
  SCALES,
  GPA_POINTS,
  percentToLetter,
  letterToGpa,
  percentFromPoints,
  weightedAverage,
  finalExamNeeded,
  pointsToNextLetter
};
