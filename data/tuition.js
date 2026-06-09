// instateutaustin.com — UT Austin tuition figures (single source of truth)
//
// Verified base figures for the 2025-26 / 2026-27 academic years.
// In-state tuition is frozen by the Texas Legislature through 2026-27.
//
// Source: UT Austin One Stop, Cost of Attendance
// https://onestop.utexas.edu/managing-costs/cost-of-attendance/
// Last verified: 2026-05-11
//
// Update yearly. All pages and the calculator pull from this file
// (the static HTML pages inline copies of these numbers; if you change
// the figures here, also sweep the HTML pages and re-generate any
// JSON-LD that quotes the figures).

module.exports = {
  // Base undergraduate, annual tuition and required fees, 15 credit hours
  inStatePerYear: 11688,
  outOfStatePerYear: 44908,
  annualSavings: 33220, // outOfStatePerYear - inStatePerYear

  // Out-of-state projected for 2026-27 (per UT One Stop projection)
  outOfStateNextYear: 47144,

  // Headline savings figures (typical pathway: year 1 out-of-state, years 2-4 in-state)
  threeYearSavings: 99660,   // 3 * annualSavings
  fourYearSavings: 132880,   // 4 * annualSavings (if residency from year 1)

  // Citation
  source: {
    name: 'UT Austin One Stop',
    url: 'https://onestop.utexas.edu/managing-costs/cost-of-attendance/',
    lastVerified: '2026-05-11',
    note: 'In-state tuition frozen by the Texas Legislature through 2026-27 academic year.'
  },

  // College-specific tuition (annual, includes differential).
  // TODO: Verify each college figure against the UT One Stop tuition matrix
  // before relying. Differentials below carry the prior structure but the
  // base updates may shift college-specific numbers slightly.
  colleges: {
    base:        { in: 11688, out: 44908, label: 'Base undergraduate (Liberal Arts, General Studies)' },
    natural:     { in: 12100, out: 45500, label: 'College of Natural Sciences' },
    engineering: { in: 14500, out: 51800, label: 'Cockrell School of Engineering' },
    cs:          { in: 15300, out: 53500, label: 'Computer Science (CSDS)' },
    business:    { in: 14200, out: 51200, label: 'McCombs School of Business' },
    comm:        { in: 12350, out: 45900, label: 'Moody College of Communication' },
    education:   { in: 11688, out: 44908, label: 'College of Education' },
    finearts:    { in: 11950, out: 45300, label: 'College of Fine Arts' }
  },

  // Credit-load multiplier vs the 15-hour baseline (used by calculator)
  creditMultiplier: { 12: 0.86, 15: 1.0, 18: 1.12 }
};
