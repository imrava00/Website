// Shared numerical and SVG path helpers for Math Foundation interactive visualizers.

export function buildContourPathForLevel(
  fn: (x: number, y: number) => number,
  level: number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  toSvgX: (x: number) => number,
  toSvgY: (y: number) => number,
  nx = 42,
  ny = 32
): string {
  const segs: string[] = [];
  const dx = (xMax - xMin) / nx;
  const dy = (yMax - yMin) / ny;
  const L = level + 1e-7;

  const interp = (a: number, b: number, va: number, vb: number) => {
    const denom = vb - va;
    if (Math.abs(denom) < 1e-12) return 0.5 * (a + b);
    return a + ((L - va) / denom) * (b - a);
  };

  for (let i = 0; i < nx; i += 1) {
    const x0 = xMin + i * dx;
    const x1 = x0 + dx;
    for (let j = 0; j < ny; j += 1) {
      const y0 = yMin + j * dy;
      const y1 = y0 + dy;
      const v00 = fn(x0, y0);
      const v10 = fn(x1, y0);
      const v11 = fn(x1, y1);
      const v01 = fn(x0, y1);
      if (
        !Number.isFinite(v00) ||
        !Number.isFinite(v10) ||
        !Number.isFinite(v11) ||
        !Number.isFinite(v01)
      ) {
        continue;
      }

      const pts: Array<{ x: number; y: number }> = [];
      if ((v00 < L) !== (v10 < L)) pts.push({ x: interp(x0, x1, v00, v10), y: y0 });
      if ((v10 < L) !== (v11 < L)) pts.push({ x: x1, y: interp(y0, y1, v10, v11) });
      if ((v11 < L) !== (v01 < L)) pts.push({ x: interp(x1, x0, v11, v01), y: y1 });
      if ((v01 < L) !== (v00 < L)) pts.push({ x: x0, y: interp(y1, y0, v01, v00) });

      if (pts.length === 2) {
        segs.push(
          `M ${toSvgX(pts[0].x).toFixed(1)} ${toSvgY(pts[0].y).toFixed(1)} L ${toSvgX(
            pts[1].x
          ).toFixed(1)} ${toSvgY(pts[1].y).toFixed(1)}`
        );
      } else if (pts.length === 4) {
        segs.push(
          `M ${toSvgX(pts[0].x).toFixed(1)} ${toSvgY(pts[0].y).toFixed(1)} L ${toSvgX(
            pts[1].x
          ).toFixed(1)} ${toSvgY(pts[1].y).toFixed(1)} M ${toSvgX(pts[2].x).toFixed(1)} ${toSvgY(
            pts[2].y
          ).toFixed(1)} L ${toSvgX(pts[3].x).toFixed(1)} ${toSvgY(pts[3].y).toFixed(1)}`
        );
      }
    }
  }
  return segs.join(' ');
}

export function gammaLanczos(z: number): number {
  if (z <= 0 && Math.abs(z - Math.round(z)) < 1e-6) return NaN;
  if (z < 0.5) {
    const s = Math.sin(Math.PI * z);
    if (Math.abs(s) < 1e-9) return NaN;
    return Math.PI / (s * gammaLanczos(1 - z));
  }
  const p = [
    0.99999999999980993,
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.13857109526572012,
    9.9843695780195716e-6,
    1.5056327351493116e-7,
  ];
  const zm = z - 1;
  let x = p[0];
  for (let i = 1; i < p.length; i += 1) {
    x += p[i] / (zm + i);
  }
  const t = zm + 7.5;
  return Math.sqrt(2 * Math.PI) * Math.pow(t, zm + 0.5) * Math.exp(-t) * x;
}

export function erfApprox(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const poly =
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t);
  return sign * (1 - poly * Math.exp(-ax * ax));
}

export function ellipticKE(k: number): { K: number; E: number } {
  const kk = Math.min(0.9995, Math.max(0, k));
  let a = 1;
  let b = Math.sqrt(1 - kk * kk);
  let sumC = 0.5 * kk * kk;
  let pow2 = 1;
  for (let n = 0; n < 8; n += 1) {
    const aNext = 0.5 * (a + b);
    const bNext = Math.sqrt(a * b);
    const cNext = 0.5 * (a - b);
    pow2 *= 2;
    sumC += pow2 * cNext * cNext;
    a = aNext;
    b = bNext;
    if (Math.abs(a - b) < 1e-12) break;
  }
  const K = Math.PI / (2 * a);
  const E = K * (1 - sumC);
  return { K, E };
}

export function lowerGammaSimp(s: number, x: number): number {
  if (x <= 0) return 0;
  // Substitution t = u^(1/s) removes t=0 singularity for all s > 0
  const uMax = Math.pow(x, s);
  const steps = 64;
  const h = uMax / steps;
  let total = 0;
  for (let i = 0; i <= steps; i += 1) {
    const u = i * h;
    const t = i === 0 ? 0 : Math.pow(u, 1 / s);
    const val = Math.exp(-t);
    const w = i === 0 || i === steps ? 1 : i % 2 === 1 ? 4 : 2;
    total += w * val;
  }
  return (h / (3 * s)) * total;
}

export function evalHermitePoly(n: number, x: number): number {
  if (n === 0) return 1;
  if (n === 1) return 2 * x;
  let h0 = 1;
  let h1 = 2 * x;
  for (let k = 1; k < n; k += 1) {
    const hNext = 2 * x * h1 - 2 * k * h0;
    h0 = h1;
    h1 = hNext;
  }
  return h1;
}

export function evalLegendreP(l: number, x: number): number {
  if (l === 0) return 1;
  if (l === 1) return x;
  let p0 = 1;
  let p1 = x;
  for (let k = 1; k < l; k += 1) {
    const pNext = ((2 * k + 1) * x * p1 - k * p0) / (k + 1);
    p0 = p1;
    p1 = pNext;
  }
  return p1;
}

export function evalBesselJ(nu: number, x: number): number {
  let sum = 0;
  for (let m = 0; m <= 24; m += 1) {
    let factM = 1;
    for (let i = 2; i <= m; i += 1) factM *= i;
    const term = (Math.pow(-1, m) * Math.pow(0.5 * x, 2 * m + nu)) / (factM * gammaLanczos(m + nu + 1));
    sum += term;
  }
  return sum;
}

export function evalJ0(x: number): number {
  let sum = 1;
  let term = 1;
  for (let m = 1; m <= 14; m += 1) {
    term *= (-x * x) / (4 * m * m);
    sum += term;
  }
  return sum;
}
