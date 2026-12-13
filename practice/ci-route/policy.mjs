// Exercise decision model only. It does not authorize a deployment or exception.
export function gate(e) {
  if (e.hardStop) return 'BLOCK: confirmed hard stop';
  for (const name of ['checkout','authorization','payment','smoke']) {
    const check = e.mandatory[name];
    if (!check || check.build !== e.build || check.environment !== e.environment || !check.evidence)
      return `BLOCK: ${name} evidence missing or out of scope`;
    if (check.outcome !== 'passed') return `BLOCK: ${name} ${check.outcome}`;
  }
  if (e.advisory !== 'passed' && !(e.advisoryReview?.risk && e.advisoryReview?.owner && e.advisoryReview?.date))
    return 'HOLD: record advisory risk and follow-up';
  return 'PROCEED: hypothetical release-owner review only';
}
