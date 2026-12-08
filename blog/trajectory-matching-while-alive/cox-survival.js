(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CoxSurvival = factory();
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  function create(record, grid) {
    if (record.format !== 'deviation-float64-le-base64-v1') throw new Error('Unsupported deviation data');
    const bytes = Uint8Array.from(atob(record.deltaFloat64LE), c => c.charCodeAt(0));
    const view = new DataView(bytes.buffer);
    const lengths = record.lengths;
    const count = lengths.reduce((a, b) => a + b, 0);
    if (bytes.length !== count * 8) throw new Error('Incomplete deviation data');
    const delta = new Float64Array(count);
    for (let i = 0; i < count; i++) delta[i] = view.getFloat64(i * 8, true);
    const base = new Float64Array(count), risk = new Float64Array(count);
    let cachedP, cachedBeta;
    function logSurvival(u, p) {
      return Math.log1p(-Math.pow(u, p));
    }
    function evaluate(beta, p) {
      if (!Number.isFinite(beta) || beta < 0 || beta > 8 || !Number.isFinite(p) || p < 1 || p > 8) throw new RangeError('Parameters outside the explorer range');
      if (p !== cachedP) {
        let offset = 0;
        for (const length of lengths) {
          let previous = logSurvival(0, p);
          // Only k < L contributes to a token weight. Never evaluate S_0(L).
          for (let k = 0; k < length - 1; k++) {
            const next = logSurvival((k + 1) / length, p);
            base[offset + k] = Math.max(0, previous - next);
            previous = next;
          }
          base[offset + length - 1] = 0;
          offset += length;
        }
        cachedP = p;
      }
      if (beta !== cachedBeta) {
        for (let i = 0; i < count; i++) risk[i] = Math.exp(Math.min(beta * delta[i], 30));
        cachedBeta = beta;
      }
      const mean = new Float64Array(grid.length), prior = new Float64Array(grid.length);
      let horizon = 0, baselineHorizon = 0, offset = 0;
      for (const length of lengths) {
        const weights = new Float64Array(length), baseline = new Float64Array(length);
        let hazard = 0, baselineHazard = 0, total = 0, baselineTotal = 0;
        for (let k = 0; k < length; k++) {
          // Score the current token before accumulating its hazard for later tokens.
          weights[k] = Math.exp(-hazard);
          baseline[k] = Math.exp(-baselineHazard);
          total += weights[k]; baselineTotal += baseline[k];
          if (k < length - 1) {
            hazard += base[offset + k] * risk[offset + k];
            baselineHazard += base[offset + k];
          }
        }
        for (let j = 0; j < grid.length; j++) {
          const position = grid[j] * length;
          const lo = Math.min(length - 1, Math.floor(position)), hi = Math.min(length - 1, lo + 1);
          const fraction = position - lo;
          mean[j] += weights[lo] + fraction * (weights[hi] - weights[lo]);
          prior[j] += baseline[lo] + fraction * (baseline[hi] - baseline[lo]);
        }
        horizon += total / length; baselineHorizon += baselineTotal / length;
        offset += length;
      }
      return {
        beta, p,
        weights: Array.from(mean, v => v / lengths.length),
        baseline: Array.from(prior, v => v / lengths.length),
        horizon: horizon / lengths.length,
        baselineHorizon: baselineHorizon / lengths.length
      };
    }
    return {evaluate};
  }
  return {create};
});
