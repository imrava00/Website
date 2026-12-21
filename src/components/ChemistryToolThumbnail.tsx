import { memo } from 'react';
import type { ChemistryToolId } from '../data/chemistryCurriculum';

interface ChemistryToolThumbnailProps {
  toolId: ChemistryToolId;
  className?: string;
}

const INK = 'var(--diagram-ink)';
const SOFT = 'var(--diagram-ink-soft)';
const MUTED = 'var(--diagram-muted)';
const FAINT = 'var(--diagram-faint)';
const GRID = 'var(--diagram-grid)';
const SURFACE = 'var(--diagram-surface)';
const BLUE = 'var(--diagram-blue)';
const ROSE = 'var(--diagram-rose)';
const EMERALD = 'var(--diagram-emerald)';
const AMBER = 'var(--diagram-amber)';
const VIOLET = 'var(--diagram-violet)';

const MATH_FONT = 'var(--font-latex)';
const UI_FONT = 'var(--font-sans)';

function fmt(n: number): string {
  return Number.isFinite(n) ? n.toFixed(1) : '0';
}

function samplePath(
  count: number,
  t0: number,
  t1: number,
  fn: (t: number) => [number, number]
): string {
  const parts: string[] = [];
  for (let i = 0; i <= count; i++) {
    const t = t0 + ((t1 - t0) * i) / count;
    const [x, y] = fn(t);
    parts.push(`${i === 0 ? 'M' : 'L'} ${fmt(x)} ${fmt(y)}`);
  }
  return parts.join(' ');
}

function sampleClosedPath(
  count: number,
  t0: number,
  t1: number,
  fn: (t: number) => [number, number]
): string {
  return `${samplePath(count, t0, t1, fn)} Z`;
}

// Precomputed mathematically exact curves for scientific accuracy
const UV_VIS_PATH = (() => {
  // Two-band Gaussian Beer-Lambert spectrum with primary peak at x=98 (lambda_max) and shoulder at x=144
  const A = (x: number) =>
    0.86 * Math.exp(-Math.pow((x - 98) / 16, 2)) +
    0.34 * Math.exp(-Math.pow((x - 144) / 15, 2));
  return samplePath(64, 36, 192, (x) => [x, 92 - 66 * A(x)]);
})();

const UV_VIS_FILL = `${UV_VIS_PATH} L 192 92 L 36 92 Z`;

const TITRATION_CURVE = (() => {
  // Exact weak acid (CH3COOH, Ka = 1.8e-5, c0 = 0.10 M, V0 = 25 mL) + 0.10 M NaOH via charge balance
  // V(pH) = V0 * (c0*alpha1 - [H+] + [OH-]) / (cb + [H+] - [OH-])
  const Ka = 1.8e-5;
  const Kw = 1e-14;
  const c0 = 0.1;
  const cb = 0.1;
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= 90; i++) {
    const pH = 2.88 + (9.65 * i) / 90;
    const h = Math.pow(10, -pH);
    const oh = Kw / h;
    const alpha1 = Ka / (h + Ka);
    const ratio = (c0 * alpha1 - h + oh) / (cb + h - oh); // V / Veq
    if (ratio >= 0 && ratio <= 1.92) {
      const x = 36 + (ratio / 1.92) * 154;
      const y = 94 - ((pH - 1.5) / 12.0) * 74;
      pts.push([x, y]);
    }
  }
  return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${fmt(x)} ${fmt(y)}`).join(' ');
})();

const TITRATION_HALF_X = 36 + (0.5 / 1.92) * 154;
const TITRATION_HALF_Y = 94 - ((4.745 - 1.5) / 12.0) * 74;
const TITRATION_EQ_X = 36 + (1.0 / 1.92) * 154;
const TITRATION_EQ_Y = 94 - ((8.72 - 1.5) / 12.0) * 74;

const DISTILLATION_VLE = (() => {
  // Ideal binary Raoult's Law T-x-y with relative volatility alpha = 3.2 (B more volatile: T_B* < T_A*)
  // Normalized T in [0, 1] where T(x=0)=1 (high bp, left) and T(x=1)=0 (low bp, right)
  const alpha = 3.4;
  const xToSvgX = (x: number) => 38 + x * 148;
  const tToSvgY = (T: number) => 88 - T * 62;
  // Exact implicit bubble curve T_bub(x) and dew curve T_dew(y) from P = x*alpha*Psat_A + (1-x)*Psat_A
  const tBub = (x: number) => 1 - Math.log(1 + (alpha - 1) * x) / Math.log(alpha);
  const yOfX = (x: number) => (alpha * x) / (1 + (alpha - 1) * x);

  const bubblePath = samplePath(48, 0, 1, (x) => [xToSvgX(x), tToSvgY(tBub(x))]);
  const dewPath = samplePath(48, 0, 1, (x) => [xToSvgX(yOfX(x)), tToSvgY(tBub(x))]);

  // Physically accurate enrichment stages: vaporize horizontally RIGHT (x -> y), condense vertically DOWN (y -> x_next)
  const stages: Array<[number, number]> = [];
  let xCur = 0.14;
  stages.push([xToSvgX(xCur), tToSvgY(tBub(xCur))]);
  for (let s = 0; s < 3; s++) {
    const tCur = tBub(xCur);
    const yNext = yOfX(xCur);
    stages.push([xToSvgX(yNext), tToSvgY(tCur)]); // horizontal tie line to dew curve (enriched in volatile B)
    const tNext = tBub(yNext);
    stages.push([xToSvgX(yNext), tToSvgY(tNext)]); // vertical condensation drop to bubble curve
    xCur = yNext;
  }

  return {
    bubblePath,
    dewPath,
    stagePoints: stages.map(([x, y]) => `${fmt(x)},${fmt(y)}`).join(' '),
    startPt: stages[0],
    endPt: stages[stages.length - 1],
  };
})();

const CHROMATOGRAM_PEAKS = (() => {
  // Van Deemter band broadening: sigma proportional to tR, equal peak area (height * sigma = const)
  const peak = (mu: number, sigma: number, amp: number) => {
    const x0 = Math.max(90, mu - 3.6 * sigma);
    const x1 = Math.min(196, mu + 3.6 * sigma);
    const curve = samplePath(36, x0, x1, (x) => [
      x,
      90 - amp * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2)),
    ]);
    return `${curve} L ${fmt(x1)} 90 L ${fmt(x0)} 90 Z`;
  };
  return {
    p1: peak(111, 4.2, 54),
    p2: peak(141, 6.2, 37),
    p3: peak(174, 8.6, 26),
  };
})();

const GAS_ISOTHERMS = (() => {
  // Exact Boyle hyperbolas P = k / V mapped onto [42, 186] x [22, 92]
  const vToX = (v: number) => 36 + (v / 5.0) * 152;
  const pToY = (p: number) => 94 - (p / 3.2) * 72;
  const iso = (T: number) => {
    const vMin = Math.max(0.32, T / 3.1);
    return samplePath(48, vMin, 4.9, (v) => [vToX(v), pToY(T / v)]);
  };
  const Tmid = 1.6;
  const v1 = 1.15;
  const v2 = 3.2;
  const workArea = `${samplePath(36, v1, v2, (v) => [vToX(v), pToY(Tmid / v)])} L ${fmt(
    vToX(v2)
  )} 94 L ${fmt(vToX(v1))} 94 Z`;
  return {
    high: iso(2.45),
    mid: iso(Tmid),
    low: iso(0.95),
    workArea,
    pt1: [vToX(v1), pToY(Tmid / v1)] as [number, number],
    pt2: [vToX(v2), pToY(Tmid / v2)] as [number, number],
  };
})();

const KINETICS_CURVES = (() => {
  // Exact 1st-order [A](t) = e^(-kt), [B](t) = 1 - e^(-kt), k chosen so t_1/2 = ln(2)/k at ~32% of axis
  const k = 2.25;
  const tHalf = Math.LN2 / k;
  const tToX = (t: number) => 38 + t * 148;
  const cToY = (c: number) => 92 - c * 66;
  return {
    decay: samplePath(48, 0, 1, (t) => [tToX(t), cToY(Math.exp(-k * t))]),
    growth: samplePath(48, 0, 1, (t) => [tToX(t), cToY(1 - Math.exp(-k * t))]),
    halfX: tToX(tHalf),
    halfY: cToY(0.5),
  };
})();

const SLATER_ZEFF = (() => {
  // Exact Slater's rules Z_eff for valence electron from Z = 1 (H) to Z = 18 (Ar)
  const values: Array<[number, number]> = [
    [1, 1.0],
    [2, 1.7],
    [3, 1.3],
    [4, 1.95],
    [5, 2.6],
    [6, 3.25],
    [7, 3.9],
    [8, 4.55],
    [9, 5.2],
    [10, 5.85],
    [11, 2.2],
    [12, 2.85],
    [13, 3.5],
    [14, 4.15],
    [15, 4.8],
    [16, 5.45],
    [17, 6.1],
    [18, 6.75],
  ];
  const map = ([z, zeff]: [number, number]): [number, number] => [
    40 + ((z - 1) / 17) * 144,
    92 - (zeff / 7.4) * 68,
  ];
  const pts = values.map(map);
  return {
    polyline: pts.map(([x, y]) => `${fmt(x)},${fmt(y)}`).join(' '),
    he: pts[1],
    ne: pts[9],
    ar: pts[17],
    li: pts[2],
    na: pts[10],
  };
})();

const PARTICLE_BOX = (() => {
  // Exact E_n proportional to n^2: n=1 -> 1, n=2 -> 4, n=3 -> 9
  const x0 = 52;
  const L = 116;
  const yBase = 96;
  const yOfN = (n: number) => yBase - 6.5 - (n * n / 9) * 64;
  const wave = (n: number, amp: number) => {
    const y0 = yOfN(n);
    return samplePath(64, 0, 1, (u) => [x0 + u * L, y0 - amp * Math.sin(n * Math.PI * u)]);
  };
  return {
    y1: yOfN(1),
    y2: yOfN(2),
    y3: yOfN(3),
    w1: wave(1, 10),
    w2: wave(2, 10),
    w3: wave(3, 10),
  };
})();

const DZ2_ORBITAL = (() => {
  // Exact polar contour of 3d_{z^2}: r(theta) = |3 cos^2(theta) - 1|
  // Upper positive lobe: theta in [0, arccos(1/sqrt(3))]
  const thetaNode = Math.acos(1 / Math.sqrt(3)); // 54.7356 deg
  const scale = 22.5; // max r = 2 => 45 px
  const cx = 110;
  const cy = 58;

  const upperLobe = sampleClosedPath(40, -thetaNode, thetaNode, (th) => {
    const r = scale * Math.max(0, 3 * Math.cos(th) * Math.cos(th) - 1);
    return [cx + r * Math.sin(th), cy - r * Math.cos(th)];
  });

  const lowerLobe = sampleClosedPath(40, -thetaNode, thetaNode, (th) => {
    const r = scale * Math.max(0, 3 * Math.cos(th) * Math.cos(th) - 1);
    return [cx + r * Math.sin(th), cy + r * Math.cos(th)];
  });

  const rightTorus = sampleClosedPath(36, thetaNode, Math.PI - thetaNode, (th) => {
    const r = scale * Math.max(0, 1 - 3 * Math.cos(th) * Math.cos(th));
    return [cx + r * Math.sin(th), cy - r * Math.cos(th)];
  });

  const leftTorus = sampleClosedPath(36, thetaNode, Math.PI - thetaNode, (th) => {
    const r = scale * Math.max(0, 1 - 3 * Math.cos(th) * Math.cos(th));
    return [cx - r * Math.sin(th), cy - r * Math.cos(th)];
  });

  return { upperLobe, lowerLobe, rightTorus, leftTorus, cx, cy };
})();

const MORSE_DATA = (() => {
  // Exact Morse potential V(r) = De * (1 - exp(-a*(r - re)))^2 with anharmonic levels
  const De = 1.0;
  const re = 1.0;
  const a = 1.45;
  const rToX = (r: number) => 34 + ((r - 0.35) / 3.15) * 154;
  const vToY = (v: number) => 92 - v * 60;
  const morseV = (r: number) => De * Math.pow(1 - Math.exp(-a * (r - re)), 2);
  const harmV = (r: number) => De * a * a * Math.pow(r - re, 2);

  const morseCurve = samplePath(80, 0.48, 3.45, (r) => [rToX(r), vToY(Math.min(1.22, morseV(r)))]);
  const harmCurve = samplePath(50, 0.38, 1.72, (r) => [rToX(r), vToY(Math.min(1.22, harmV(r)))]);

  // Exact anharmonic vibrational eigenvalues E_v = w(v+0.5) - w*xe*(v+0.5)^2, bounded by classical turning points
  const w = 0.34;
  const wxe = 0.032;
  const levels = [0, 1, 2, 3].map((v) => {
    const E = w * (v + 0.5) - wxe * Math.pow(v + 0.5, 2);
    const s = Math.sqrt(E / De);
    const rMinus = re - Math.log(1 + s) / a;
    const rPlus = re - Math.log(1 - s) / a;
    return { v, y: vToY(E), x1: rToX(rMinus), x2: rToX(rPlus) };
  });

  return { morseCurve, harmCurve, levels, yDiss: vToY(De), xRe: rToX(re) };
})();

const GIBBS_WELL = (() => {
  // Exact Gibbs energy of reaction G(xi) = (1-xi)*G_R + xi*G_P + RT*[(1-xi)ln(1-xi) + xi ln(xi)]
  const Gr = 0.72;
  const Gp = 0.42;
  const RT = 0.52;
  const G = (xi: number) => {
    const e = Math.max(1e-4, Math.min(1 - 1e-4, xi));
    return (1 - e) * Gr + e * Gp + RT * ((1 - e) * Math.log(1 - e) + e * Math.log(e));
  };
  const xiToX = (xi: number) => 40 + xi * 144;
  const gToY = (g: number) => 84 - g * 68;

  // Exact minimum at xi_eq = K / (1 + K), where K = exp(-(Gp - Gr)/RT)
  const K = Math.exp(-(Gp - Gr) / RT);
  const xiEq = K / (1 + K);
  const gEq = G(xiEq);

  return {
    curve: samplePath(72, 0.015, 0.985, (xi) => [xiToX(xi), gToY(G(xi))]),
    eqX: xiToX(xiEq),
    eqY: gToY(gEq),
    rY: gToY(Gr),
    pY: gToY(Gp),
  };
})();

const SPECIATION_CURVES = (() => {
  // Exact diprotic acid speciation: pKa1 = 4.2, pKa2 = 9.0, pH in [0.5, 13.5]
  const Ka1 = Math.pow(10, -4.2);
  const Ka2 = Math.pow(10, -9.0);
  const phToX = (ph: number) => 36 + ((ph - 0.5) / 13.0) * 150;
  const aToY = (a: number) => 92 - a * 66;
  const fracs = (ph: number) => {
    const h = Math.pow(10, -ph);
    const D = h * h + h * Ka1 + Ka1 * Ka2;
    return [(h * h) / D, (h * Ka1) / D, (Ka1 * Ka2) / D] as const;
  };
  return {
    a0: samplePath(72, 0.5, 13.5, (ph) => [phToX(ph), aToY(fracs(ph)[0])]),
    a1: samplePath(72, 0.5, 13.5, (ph) => [phToX(ph), aToY(fracs(ph)[1])]),
    a2: samplePath(72, 0.5, 13.5, (ph) => [phToX(ph), aToY(fracs(ph)[2])]),
    x1: phToX(4.2),
    x2: phToX(9.0),
    yHalf: aToY(0.5),
  };
})();

const CV_DUCK_PATH = (() => {
  // Authentic reversible 1e- Nicholson/Randles-Sevcik cyclic voltammogram (IUPAC: anodic + upward, cathodic - downward)
  // Forward anodic sweep from E = -0.55 to +0.55 around E_1/2 = 0, reverse cathodic sweep back to -0.55
  const eToX = (e: number) => 112 + e * 134;
  const iToY = (cur: number) => 58 - cur * 36;

  // Accurate smooth peak + Cottrell t^(-1/2) tail representation for reversible redox couple
  const fwdCurrent = (e: number) => {
    const u = (e - 0.06) / 0.085;
    if (u < -4) return 0.02;
    const rise = 1 / (1 + Math.exp(-1.55 * (u + 0.5)));
    const decay = u > 0.35 ? 1 / Math.sqrt(1 + 2.6 * (u - 0.35)) : 1;
    const peakBoost = 0.36 * Math.exp(-Math.pow((u - 0.25) / 0.95, 2));
    return (0.72 * rise + peakBoost) * decay;
  };

  const revCurrent = (e: number) => {
    // Switching potential E_lambda = 0.54
    const endI = fwdCurrent(0.54);
    const w = (0.54 - e) / 0.085; // distance swept backwards
    const u = (-0.06 - e) / 0.085;
    const baseDecay = endI * Math.exp(-0.55 * Math.max(0, w));
    const drop = 1 / (1 + Math.exp(-1.55 * (u + 0.5)));
    const tail = u > 0.35 ? 1 / Math.sqrt(1 + 2.6 * (u - 0.35)) : 1;
    const peakBoost = 0.38 * Math.exp(-Math.pow((u - 0.25) / 0.95, 2));
    return baseDecay - (0.78 * drop + peakBoost) * tail;
  };

  const pts: Array<[number, number]> = [];
  let maxI = -Infinity;
  let maxPt: [number, number] = [112, 58];
  for (let k = 0; k <= 64; k++) {
    const e = -0.54 + (1.08 * k) / 64;
    const cur = fwdCurrent(e);
    const p: [number, number] = [eToX(e), iToY(cur)];
    if (cur > maxI) {
      maxI = cur;
      maxPt = p;
    }
    pts.push(p);
  }
  let minI = Infinity;
  let minPt: [number, number] = [112, 58];
  for (let k = 0; k <= 64; k++) {
    const e = 0.54 - (1.08 * k) / 64;
    const cur = revCurrent(e);
    const p: [number, number] = [eToX(e), iToY(cur)];
    if (cur < minI) {
      minI = cur;
      minPt = p;
    }
    pts.push(p);
  }

  return {
    path: pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${fmt(x)} ${fmt(y)}`).join(' '),
    epa: maxPt,
    epc: minPt,
  };
})();

function renderSvgBody(toolId: ChemistryToolId) {
  switch (toolId) {
    case 'cathode-ray': {
      // Exact kinematics in a flared Crookes CRT:
      // linear before plates (x=33..72), parabolic inside uniform E-field (x=72..120),
      // and straight tangent drift (x=120..xScreen) onto the curved phosphor screen
      const x1 = 72;
      const x2 = 120;
      const y0 = 60;
      const k = -0.0022; // upward deflection toward + upper plate for negative electron
      const para = samplePath(24, x1, x2, (x) => [x, y0 + k * (x - x1) * (x - x1)]);
      const yExit = y0 + k * (x2 - x1) * (x2 - x1);
      const slopeExit = 2 * k * (x2 - x1);
      // Exact intersection with phosphor screen quad Bezier: P0=(186,24), P1=(198,60), P2=(186,96)
      let tHit = 0.25;
      for (let i = 0; i < 12; i += 1) {
        const y = 24 + 72 * tHit;
        const x = 186 + 24 * tHit * (1 - tHit);
        const f = y - (yExit + slopeExit * (x - x2));
        const df = 72 - slopeExit * 24 * (1 - 2 * tHit);
        tHit -= f / df;
      }
      const xScreen = 186 + 24 * tHit * (1 - tHit);
      const yScreen = 24 + 72 * tHit;
      return (
        <>
          {/* Flared Crookes CRT glass envelope: cylindrical neck + conical bell + curved screen */}
          <path
            d="M 24 43 L 128 43 C 148 43 166 24 186 24 Q 198 60 186 96 C 166 96 148 77 128 77 L 24 77 Q 18 60 24 43 Z"
            fill={SURFACE}
            fillOpacity="0.45"
            stroke={MUTED}
            strokeWidth="1.3"
          />
          {/* Curved ZnS phosphor screen coating */}
          <path
            d="M 186 24 Q 198 60 186 96"
            fill="none"
            stroke={EMERALD}
            strokeOpacity="0.45"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Heated cathode + anode collimator slits */}
          <line x1="33" y1="53" x2="33" y2="67" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="54" y1="45" x2="54" y2="56.5" stroke={SOFT} strokeWidth="1.8" />
          <line x1="54" y1="63.5" x2="54" y2="75" stroke={SOFT} strokeWidth="1.8" />
          {/* Uniform downward E-field lines between parallel plates */}
          {[84, 96, 108].map((fx) => (
            <line
              key={fx}
              x1={fx}
              y1="50.5"
              x2={fx}
              y2="69.5"
              stroke={FAINT}
              strokeWidth="0.9"
              strokeDasharray="2 2"
            />
          ))}
          {/* Deflection capacitor plates */}
          <line x1={x1} y1="48" x2={x2} y2="48" stroke={ROSE} strokeWidth="2.2" strokeLinecap="round" />
          <line x1={x1} y1="72" x2={x2} y2="72" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" />
          <text x="96" y="38.5" textAnchor="middle" fontSize="9" fontFamily={UI_FONT} fill={ROSE} fontWeight="700">+</text>
          <text x="96" y="87" textAnchor="middle" fontSize="9.5" fontFamily={UI_FONT} fill={BLUE} fontWeight="700">−</text>
          {/* Undeflected reference axis */}
          <line x1="34" y1="60" x2="191.5" y2="60" stroke={FAINT} strokeWidth="1" strokeDasharray="3 3" />
          {/* Exact piecewise electron trajectory: linear -> parabola -> tangent drift */}
          <path
            d={`M 34 60 L ${x1} 60 ${para.replace('M', 'L')} L ${fmt(xScreen)} ${fmt(yScreen)}`}
            fill="none"
            stroke={EMERALD}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Glowing phosphor impact spot */}
          <circle cx={xScreen} cy={yScreen} r="5.2" fill={EMERALD} fillOpacity="0.22" />
          <circle cx={xScreen} cy={yScreen} r="2.7" fill={EMERALD} />
          <text x="155" y="40" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={EMERALD} fontWeight="600">
            e<tspan fontStyle="normal" dy="-2.5" fontSize="6.5">−</tspan>
          </text>
        </>
      );
    }

    case 'gold-foil': {
      // Exact Rutherford hyperbolic Coulomb trajectories with a SINGLE shared scale a = Ze^2/(4*pi*eps0*E)
      // around the central +Ze gold nucleus at (132, 58)
      const nx = 132;
      const ny = 58;
      const a = 3.6;
      const hyperbola = (bSigned: number) => {
        const sign = bSigned >= 0 ? 1 : -1;
        const b = Math.abs(bSigned);
        const e = Math.hypot(a, b) / a;
        const theta0 = Math.atan2(b, a);
        const cosR = -Math.cos(theta0);
        const sinR = -Math.sin(theta0);
        return samplePath(96, -5.6, 5.6, (t) => {
          const xp = a * (e + Math.cosh(t));
          const yp = b * Math.sinh(t);
          const rx = xp * cosR - yp * sinR;
          const ry = xp * sinR + yp * cosR;
          return [nx + rx, ny + sign * ry];
        });
      };
      const rays: Array<{ b: number; color: string; width: number; opacity?: number }> = [
        { b: 28, color: EMERALD, width: 1.45, opacity: 0.85 },
        { b: -28, color: EMERALD, width: 1.45, opacity: 0.85 },
        { b: 12, color: BLUE, width: 1.7 },
        { b: -12, color: BLUE, width: 1.7 },
        { b: 2.5, color: ROSE, width: 1.9 },
        { b: -2.5, color: ROSE, width: 1.9 },
      ];
      return (
        <>
          <defs>
            <clipPath id="gold-foil-bounds">
              <rect x="22" y="10" width="176" height="96" />
            </clipPath>
          </defs>
          {/* Thin gold foil plane */}
          <rect
            x="130"
            y="12"
            width="4"
            height="92"
            rx="1.8"
            fill={AMBER}
            fillOpacity="0.2"
            stroke={AMBER}
            strokeWidth="0.85"
            strokeOpacity="0.55"
          />
          <g clipPath="url(#gold-foil-bounds)">
            {rays.map((ray) => (
              <path
                key={ray.b}
                d={hyperbola(ray.b)}
                fill="none"
                stroke={ray.color}
                strokeWidth={ray.width}
                strokeOpacity={ray.opacity ?? 1}
                strokeLinecap="round"
              />
            ))}
          </g>
          {/* Incoming parallel alpha-beam direction chevrons on left */}
          {[
            { y: ny - 28, color: EMERALD },
            { y: ny - 12, color: BLUE },
            { y: ny + 12, color: BLUE },
            { y: ny + 28, color: EMERALD },
          ].map((arr) => (
            <polygon
              key={arr.y}
              points={`45,${arr.y} 40.5,${arr.y - 2.3} 40.5,${arr.y + 2.3}`}
              fill={arr.color}
              fillOpacity="0.85"
            />
          ))}
          {/* Dense gold nucleus +Ze */}
          <circle cx={nx} cy={ny} r="4.8" fill={AMBER} fillOpacity="0.28" stroke={AMBER} strokeWidth="1.5" />
          <text x={nx} y={ny + 2.7} textAnchor="middle" fontSize="7.8" fontFamily={UI_FONT} fill={AMBER} fontWeight="700">+</text>
          <text x="141" y={ny + 2.8} fontSize="8" fontFamily={MATH_FONT} fontStyle="italic" fill={AMBER} fontWeight="600">
            +Ze
          </text>
          <text x="24" y="21" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={SOFT} fontWeight="600">
            α (He<tspan fontStyle="normal" dy="-2.5" fontSize="6">2+</tspan><tspan dy="2.5">)</tspan>
          </text>
        </>
      );
    }

    case 'oil-drop':
      return (
        <>
          {/* Parallel capacitor plates */}
          <line x1="48" y1="24" x2="172" y2="24" stroke={ROSE} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="48" y1="92" x2="172" y2="92" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" />
          <text x="178" y="27" fontSize="8.5" fontFamily={MATH_FONT} fill={ROSE} fontWeight="600">+V</text>
          <text x="178" y="95" fontSize="8.5" fontFamily={MATH_FONT} fill={BLUE} fontWeight="600">0</text>
          {/* Uniform E-field vertical lines */}
          {[68, 152].map((fx) => (
            <g key={fx} opacity="0.45">
              <line x1={fx} y1="30" x2={fx} y2="85" stroke={MUTED} strokeWidth="1" strokeDasharray="2 2" />
              <polygon points={`${fx},87 ${fx - 2.3},82 ${fx + 2.3},82`} fill={MUTED} />
            </g>
          ))}
          <text x="58" y="61" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">E</text>
          {/* Suspended negatively charged oil droplet */}
          <line x1="110" y1="49" x2="110" y2="33" stroke={EMERALD} strokeWidth="2" />
          <polygon points="110,29 106.8,35 113.2,35" fill={EMERALD} />
          <line x1="110" y1="67" x2="110" y2="83" stroke={ROSE} strokeWidth="2" />
          <polygon points="110,87 106.8,81 113.2,81" fill={ROSE} />
          <circle cx="110" cy="58" r="9" fill={AMBER} fillOpacity="0.22" stroke={AMBER} strokeWidth="1.9" />
          <text x="110" y="61" textAnchor="middle" fontSize="8" fontFamily={MATH_FONT} fill={AMBER} fontWeight="700">−q</text>
          <text x="121" y="42" fontSize="8.8" fontFamily={MATH_FONT} fontStyle="italic" fill={EMERALD} fontWeight="600">
            qE
          </text>
          <text x="121" y="81" fontSize="8.8" fontFamily={MATH_FONT} fontStyle="italic" fill={ROSE} fontWeight="600">
            mg
          </text>
        </>
      );

    case 'flame-test': {
      // Authentic Bunsen burner (inner blue primary cone + outer flame) + calibrated dark emission spectrum (400-700 nm)
      const nmToX = (nm: number) => 110 + ((nm - 390) / 310) * 84;
      const lines: Array<[number, string, number]> = [
        [410, VIOLET, 1.5], // H-delta / K violet
        [434, BLUE, 1.8],
        [486, BLUE, 1.8],
        [524, EMERALD, 1.8], // Ba / Cu green
        [589, AMBER, 2.6], // Na D-doublet (589.0 / 589.6 nm)
        [656, ROSE, 2.0], // Sr / Li / H-alpha crimson
      ];
      return (
        <>
          {/* Outer luminous flame */}
          <path
            d="M 60 92 C 42 82 44 52 60 22 C 76 52 78 82 60 92 Z"
            fill={AMBER}
            fillOpacity="0.24"
            stroke={AMBER}
            strokeWidth="1.7"
          />
          {/* Inner primary blue oxidizing cone */}
          <path
            d="M 60 91 C 52 84 53 67 60 50 C 67 67 68 84 60 91 Z"
            fill={BLUE}
            fillOpacity="0.34"
            stroke={BLUE}
            strokeWidth="1.4"
          />
          {/* Bunsen barrel + collar */}
          <rect x="52" y="92" width="16" height="10" rx="1.5" fill={MUTED} />
          {/* Spectroscope dark band */}
          <rect x="106" y="30" width="92" height="52" rx="4" fill={INK} fillOpacity="0.1" stroke={MUTED} strokeWidth="1.1" />
          {lines.map(([nm, color, w]) => (
            <line key={nm} x1={nmToX(nm)} y1="33" x2={nmToX(nm)} y2="79" stroke={color} strokeWidth={w} />
          ))}
          {/* Wavelength scale */}
          <text x="112" y="93" fontSize="7.5" fontFamily={UI_FONT} fill={MUTED}>400</text>
          <text x="150" y="93" textAnchor="middle" fontSize="7.5" fontFamily={UI_FONT} fill={MUTED}>550</text>
          <text x="194" y="93" textAnchor="end" fontSize="7.5" fontFamily={UI_FONT} fill={MUTED}>700 nm</text>
        </>
      );
    }

    case 'spectrophotometry':
      return (
        <>
          {/* Axes */}
          <line x1="34" y1="92" x2="194" y2="92" stroke={MUTED} strokeWidth="1.2" />
          <line x1="34" y1="20" x2="34" y2="92" stroke={MUTED} strokeWidth="1.2" />
          {/* Exact Beer-Lambert UV-Vis absorption curve */}
          <path d={UV_VIS_FILL} fill={BLUE} fillOpacity="0.14" stroke="none" />
          <path d={UV_VIS_PATH} fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" />
          {/* Exact lambda_max vertical drop to x=98, y=92-66*0.86=35.2 */}
          <line x1="98" y1="35.2" x2="98" y2="92" stroke={ROSE} strokeWidth="1.2" strokeDasharray="3 2.5" />
          <circle cx="98" cy="35.2" r="3" fill={ROSE} />
          <text x="104" y="34" fontSize="8.8" fontFamily={MATH_FONT} fontStyle="italic" fill={ROSE} fontWeight="600">
            λ<tspan fontStyle="normal" dy="2.5" fontSize="6.5">max</tspan>
          </text>
          <text x="26" y="25" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">A</text>
          <text x="192" y="104" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">λ</text>
        </>
      );

    case 'rydberg-spectroscopy': {
      // Physically accurate 60-deg equilateral glass prism (apex UP at (104,22), base y=86)
      // Incoming white ray angled slightly up hits left face at (84, 57), refracts DOWN inside prism
      // toward base (normal points upper-left), and refracts FURTHER DOWN at right face:
      // Red (656 nm) bends LEAST (top); Violet (410 nm) bends MOST (bottom)
      return (
        <>
          {/* Incoming collimated white discharge beam */}
          <line x1="20" y1="67" x2="84" y2="57" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
          {/* 60-degree equilateral dispersion prism */}
          <polygon
            points="104,22 67,86 141,86"
            fill={BLUE}
            fillOpacity="0.1"
            stroke={SOFT}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {/* Internal refracted fan (bending downward toward prism base, dispersion starts at 1st face) */}
          <line x1="84" y1="57" x2="124" y2="57" stroke={ROSE} strokeWidth="1.2" strokeOpacity="0.65" />
          <line x1="84" y1="57" x2="127" y2="62" stroke={VIOLET} strokeWidth="1.2" strokeOpacity="0.65" />
          {/* Dispersed Balmer lines exiting right face, all refracting further downward */}
          <line x1="124" y1="57" x2="196" y2="67" stroke={ROSE} strokeWidth="2" />
          <line x1="125" y1="59" x2="196" y2="75" stroke={EMERALD} strokeWidth="2" />
          <line x1="126" y1="60.5" x2="196" y2="83" stroke={BLUE} strokeWidth="2" />
          <line x1="127" y1="62" x2="196" y2="91" stroke={VIOLET} strokeWidth="2" />
          <text x="194" y="61" textAnchor="end" fontSize="7.5" fontFamily={MATH_FONT} fontStyle="italic" fill={ROSE} fontWeight="600">
            H<tspan fontStyle="normal" dy="2" fontSize="5.8">α</tspan>
          </text>
          <text x="194" y="102" textAnchor="end" fontSize="7.5" fontFamily={MATH_FONT} fontStyle="italic" fill={VIOLET} fontWeight="600">
            H<tspan fontStyle="normal" dy="2" fontSize="5.8">δ</tspan>
          </text>
        </>
      );
    }

    case 'titration':
      return (
        <>
          <line x1="36" y1="94" x2="192" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <line x1="36" y1="18" x2="36" y2="94" stroke={MUTED} strokeWidth="1.2" />
          {/* pH = 7 neutral reference line */}
          <line x1="36" y1={94 - ((7 - 1.5) / 12) * 74} x2="192" y2={94 - ((7 - 1.5) / 12) * 74} stroke={FAINT} strokeWidth="0.9" strokeDasharray="2 2.5" />
          {/* Equivalence volume guide */}
          <line x1={TITRATION_EQ_X} y1="20" x2={TITRATION_EQ_X} y2="94" stroke={ROSE} strokeWidth="1.1" strokeDasharray="3 2.5" strokeOpacity="0.7" />
          {/* Exact weak-acid strong-base curve */}
          <path d={TITRATION_CURVE} fill="none" stroke={BLUE} strokeWidth="2.1" strokeLinecap="round" />
          {/* Buffer half-equivalence point (pH = pKa) */}
          <circle cx={TITRATION_HALF_X} cy={TITRATION_HALF_Y} r="2.8" fill={EMERALD} />
          <text x={TITRATION_HALF_X - 2} y={TITRATION_HALF_Y - 7} textAnchor="middle" fontSize="7.8" fontFamily={MATH_FONT} fill={EMERALD} fontWeight="600">
            p<tspan fontStyle="italic">K</tspan><tspan dy="2" fontSize="5.8">a</tspan>
          </text>
          {/* Equivalence point (pH ~ 8.72 > 7) */}
          <circle cx={TITRATION_EQ_X} cy={TITRATION_EQ_Y} r="3.3" fill={ROSE} />
          <text x={TITRATION_EQ_X + 6} y={TITRATION_EQ_Y + 3} fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={ROSE} fontWeight="600">
            V<tspan fontStyle="normal" dy="2" fontSize="6">eq</tspan>
          </text>
          <text x="31" y="24" textAnchor="end" fontSize="8" fontFamily={UI_FONT} fill={MUTED} fontWeight="600">pH</text>
          <text x="192" y="105" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">V</text>
        </>
      );

    case 'distillation-lab':
      return (
        <>
          <line x1="38" y1="92" x2="188" y2="92" stroke={MUTED} strokeWidth="1.2" />
          <line x1="38" y1="20" x2="38" y2="92" stroke={MUTED} strokeWidth="1.2" />
          {/* Upper Dew-Point (Vapor y_B) curve */}
          <path d={DISTILLATION_VLE.dewPath} fill="none" stroke={ROSE} strokeWidth="1.9" />
          {/* Lower Bubble-Point (Liquid x_B) curve */}
          <path d={DISTILLATION_VLE.bubblePath} fill="none" stroke={BLUE} strokeWidth="1.9" />
          {/* Physically accurate enrichment steps moving RIGHT & DOWN toward volatile B */}
          <polyline
            points={DISTILLATION_VLE.stagePoints}
            fill="none"
            stroke={EMERALD}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx={DISTILLATION_VLE.startPt[0]} cy={DISTILLATION_VLE.startPt[1]} r="2.6" fill={EMERALD} />
          <circle cx={DISTILLATION_VLE.endPt[0]} cy={DISTILLATION_VLE.endPt[1]} r="2.6" fill={EMERALD} />
          <text x="32" y="26" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">T</text>
          <text x="188" y="104" textAnchor="end" fontSize="8" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">
            x<tspan fontStyle="normal" dy="2" fontSize="5.8">B</tspan><tspan dy="-2">, y</tspan><tspan fontStyle="normal" dy="2" fontSize="5.8">B</tspan>
          </text>
        </>
      );

    case 'chromatography-lab':
      return (
        <>
          {/* Synchronized TLC plate */}
          <rect x="30" y="20" width="38" height="74" rx="2.5" fill={SURFACE} fillOpacity="0.6" stroke={SOFT} strokeWidth="1.4" />
          <line x1="33" y1="84" x2="65" y2="84" stroke={MUTED} strokeWidth="1" strokeDasharray="2 2" />
          <line x1="33" y1="28" x2="65" y2="28" stroke={BLUE} strokeWidth="1" strokeDasharray="2 2" />
          {/* High Rf (blue) elutes first; middle Rf (emerald) second; low Rf (rose) last */}
          <circle cx="49" cy="39" r="3.4" fill={BLUE} />
          <circle cx="49" cy="56" r="3.4" fill={EMERALD} />
          <circle cx="49" cy="72" r="3.4" fill={ROSE} />
          {/* Chromatogram baseline + Van Deemter band-broadened Gaussian peaks */}
          <line x1="86" y1="90" x2="196" y2="90" stroke={MUTED} strokeWidth="1.2" />
          <path d={CHROMATOGRAM_PEAKS.p1} fill={BLUE} fillOpacity="0.18" stroke={BLUE} strokeWidth="1.7" />
          <path d={CHROMATOGRAM_PEAKS.p2} fill={EMERALD} fillOpacity="0.18" stroke={EMERALD} strokeWidth="1.7" />
          <path d={CHROMATOGRAM_PEAKS.p3} fill={ROSE} fillOpacity="0.18" stroke={ROSE} strokeWidth="1.7" />
          <text x="195" y="103" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">
            t<tspan fontStyle="normal" dy="2" fontSize="6">R</tspan>
          </text>
        </>
      );

    case 'gas-laws':
      return (
        <>
          <line x1="36" y1="94" x2="190" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <line x1="36" y1="20" x2="36" y2="94" stroke={MUTED} strokeWidth="1.2" />
          {/* Exact isothermal work W = int P dV shaded under T2 isotherm */}
          <path d={GAS_ISOTHERMS.workArea} fill={AMBER} fillOpacity="0.15" />
          {/* Exact Boyle isotherms P = nRT / V */}
          <path d={GAS_ISOTHERMS.high} fill="none" stroke={ROSE} strokeWidth="1.8" />
          <path d={GAS_ISOTHERMS.mid} fill="none" stroke={AMBER} strokeWidth="1.9" />
          <path d={GAS_ISOTHERMS.low} fill="none" stroke={BLUE} strokeWidth="1.8" />
          <circle cx={GAS_ISOTHERMS.pt1[0]} cy={GAS_ISOTHERMS.pt1[1]} r="2.6" fill={AMBER} />
          <circle cx={GAS_ISOTHERMS.pt2[0]} cy={GAS_ISOTHERMS.pt2[1]} r="2.6" fill={AMBER} />
          <text x="30" y="26" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">P</text>
          <text x="190" y="105" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">V</text>
        </>
      );

    case 'calorimetry': {
      // Exact Regnault-Pfaundler thermogram: flat pre-period, rapid exothermic rise, linear Newton cooling,
      // and exact linear back-extrapolation to mixing time t_0 = 84
      const xMix = 84;
      const yPre = 80;
      const yExtrap = 28;
      // Post-period linear cooling passes through (84, 28) -> (186, 45)
      const coolingY = (x: number) => yExtrap + ((45 - yExtrap) / (186 - xMix)) * (x - xMix);
      const risePath = samplePath(24, xMix, 114, (x) => {
        const u = (x - xMix) / 30;
        const y = yPre + (coolingY(x) - yPre) * (1 - Math.exp(-5.2 * u));
        return [x, y];
      });
      return (
        <>
          <line x1="34" y1="94" x2="192" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <line x1="34" y1="20" x2="34" y2="94" stroke={MUTED} strokeWidth="1.2" />
          {/* Measured thermogram */}
          <path
            d={`M 38 ${yPre} L ${xMix} ${yPre} ${risePath.replace('M', 'L')} L 186 45`}
            fill="none"
            stroke={ROSE}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Linear Newton cooling back-extrapolation to t0 */}
          <line x1={xMix} y1={yExtrap} x2="114" y2={coolingY(114)} stroke={ROSE} strokeWidth="1.2" strokeDasharray="3 2.5" />
          {/* Corrected Delta T double-headed arrow */}
          <line x1={xMix} y1={yExtrap + 3} x2={xMix} y2={yPre - 3} stroke={EMERALD} strokeWidth="1.7" />
          <polygon points={`${xMix},${yExtrap} ${xMix - 2.8},${yExtrap + 5} ${xMix + 2.8},${yExtrap + 5}`} fill={EMERALD} />
          <polygon points={`${xMix},${yPre} ${xMix - 2.8},${yPre - 5} ${xMix + 2.8},${yPre - 5}`} fill={EMERALD} />
          <text x="61" y="57" fontSize="9" fontFamily={MATH_FONT} fill={EMERALD} fontWeight="600">
            Δ<tspan fontStyle="italic">T</tspan>
          </text>
          <text x="29" y="26" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">T</text>
          <text x="191" y="105" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">t</text>
        </>
      );
    }

    case 'kinetics-lab':
      return (
        <>
          <line x1="38" y1="92" x2="190" y2="92" stroke={MUTED} strokeWidth="1.2" />
          <line x1="38" y1="20" x2="38" y2="92" stroke={MUTED} strokeWidth="1.2" />
          {/* Exact 1st-order reactant decay [A](t) = [A]0 e^(-kt) & product growth */}
          <path d={KINETICS_CURVES.decay} fill="none" stroke={ROSE} strokeWidth="2.1" strokeLinecap="round" />
          <path d={KINETICS_CURVES.growth} fill="none" stroke={EMERALD} strokeWidth="2.1" strokeLinecap="round" />
          {/* Exact half-life t_{1/2} at 50% crossing */}
          <line x1={KINETICS_CURVES.halfX} y1={KINETICS_CURVES.halfY} x2={KINETICS_CURVES.halfX} y2="92" stroke={BLUE} strokeWidth="1.2" strokeDasharray="3 2.5" />
          <line x1="38" y1={KINETICS_CURVES.halfY} x2={KINETICS_CURVES.halfX} y2={KINETICS_CURVES.halfY} stroke={FAINT} strokeWidth="1" strokeDasharray="2 2.5" />
          <circle cx={KINETICS_CURVES.halfX} cy={KINETICS_CURVES.halfY} r="3" fill={BLUE} />
          <text x={KINETICS_CURVES.halfX + 6} y={KINETICS_CURVES.halfY - 5} fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={BLUE} fontWeight="600">
            t<tspan fontStyle="normal" dy="2.5" fontSize="6">1/2</tspan>
          </text>
          <text x="33" y="26" textAnchor="end" fontSize="8" fontFamily={MATH_FONT} fill={MUTED} fontWeight="600">[C]</text>
          <text x="190" y="104" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">t</text>
        </>
      );

    case 'galvanic-cell':
      return (
        <>
          {/* Anode & cathode beakers */}
          <rect x="30" y="50" width="56" height="44" rx="4" fill={BLUE} fillOpacity="0.12" stroke={SOFT} strokeWidth="1.4" />
          <rect x="134" y="50" width="56" height="44" rx="4" fill={EMERALD} fillOpacity="0.12" stroke={SOFT} strokeWidth="1.4" />
          {/* Metal electrodes */}
          <rect x="42" y="40" width="10" height="44" rx="1.5" fill={BLUE} fillOpacity="0.72" />
          <rect x="168" y="40" width="10" height="44" rx="1.5" fill={AMBER} fillOpacity="0.8" />
          <text x="47" y="104" textAnchor="middle" fontSize="8" fontFamily={UI_FONT} fill={BLUE} fontWeight="600">Zn (−)</text>
          <text x="173" y="104" textAnchor="middle" fontSize="8" fontFamily={UI_FONT} fill={AMBER} fontWeight="600">Cu (+)</text>
          {/* KNO3 salt bridge */}
          <path d="M 74 72 L 74 42 Q 74 34 82 34 L 138 34 Q 146 34 146 42 L 146 72" fill="none" stroke={MUTED} strokeWidth="5" strokeLinecap="round" strokeOpacity="0.4" />
          {/* External wire + electron flow arrow */}
          <path d="M 47 40 L 47 20 L 173 20 L 173 40" fill="none" stroke={INK} strokeWidth="1.4" />
          <polygon points="88,20 82,17.2 82,22.8" fill={INK} />
          <text x="77" y="15" textAnchor="middle" fontSize="7.5" fontFamily={MATH_FONT} fontStyle="italic" fill={SOFT} fontWeight="600">
            e<tspan fontStyle="normal" dy="-2" fontSize="5.8">−</tspan>
          </text>
          {/* Voltmeter */}
          <circle cx="110" cy="20" r="8.5" fill={SURFACE} stroke={EMERALD} strokeWidth="1.6" />
          <text x="110" y="23" textAnchor="middle" fontSize="9" fontFamily={UI_FONT} fill={EMERALD} fontWeight="700">V</text>
        </>
      );

    case 'electrolysis-lab':
      return (
        <>
          {/* Hofmann voltameter twin graduated tubes + central bridge */}
          <rect x="62" y="20" width="22" height="72" rx="4" fill="none" stroke={SOFT} strokeWidth="1.5" />
          <rect x="136" y="20" width="22" height="72" rx="4" fill="none" stroke={SOFT} strokeWidth="1.5" />
          <line x1="84" y1="68" x2="136" y2="68" stroke={SOFT} strokeWidth="1.6" />
          <line x1="110" y1="30" x2="110" y2="68" stroke={SOFT} strokeWidth="1.6" />
          <circle cx="110" cy="26" r="5" fill={BLUE} fillOpacity="0.16" stroke={SOFT} strokeWidth="1.3" />
          {/* Exact 2:1 gas headspace: left H2 headspace = 36 px (y=20..56), right O2 headspace = 18 px (y=20..38) */}
          <rect x="63.5" y="56" width="19" height="34.5" rx="1.5" fill={BLUE} fillOpacity="0.2" />
          <rect x="137.5" y="38" width="19" height="52.5" rx="1.5" fill={BLUE} fillOpacity="0.2" />
          {/* Pt electrodes at bottom */}
          <rect x="70.5" y="78" width="5" height="12" rx="1" fill={INK} fillOpacity="0.7" />
          <rect x="144.5" y="78" width="5" height="12" rx="1" fill={INK} fillOpacity="0.7" />
          {/* Rising gas bubbles */}
          <circle cx="73" cy="68" r="2" fill={EMERALD} />
          <circle cx="70" cy="62" r="1.6" fill={EMERALD} />
          <circle cx="147" cy="62" r="1.8" fill={ROSE} />
          <text x="73" y="42" textAnchor="middle" fontSize="8.5" fontFamily={UI_FONT} fill={EMERALD} fontWeight="700">
            2 H<tspan dy="2" fontSize="6">2</tspan>
          </text>
          <text x="147" y="32" textAnchor="middle" fontSize="8.5" fontFamily={UI_FONT} fill={ROSE} fontWeight="700">
            O<tspan dy="2" fontSize="6">2</tspan>
          </text>
          <text x="73" y="103" textAnchor="middle" fontSize="8" fontFamily={UI_FONT} fill={MUTED} fontWeight="600">− Cathode</text>
          <text x="147" y="103" textAnchor="middle" fontSize="8" fontFamily={UI_FONT} fill={MUTED} fontWeight="600">+ Anode</text>
        </>
      );

    case 'cyclic-voltammetry':
      return (
        <>
          <line x1="30" y1="58" x2="194" y2="58" stroke={MUTED} strokeWidth="1" />
          <line x1="112" y1="16" x2="112" y2="100" stroke={MUTED} strokeWidth="1" strokeDasharray="3 2.5" />
          <path d={CV_DUCK_PATH.path} fill={EMERALD} fillOpacity="0.09" stroke={EMERALD} strokeWidth="2" strokeLinejoin="round" />
          <circle cx={CV_DUCK_PATH.epa[0]} cy={CV_DUCK_PATH.epa[1]} r="2.8" fill={BLUE} />
          <circle cx={CV_DUCK_PATH.epc[0]} cy={CV_DUCK_PATH.epc[1]} r="2.8" fill={ROSE} />
          <text x={CV_DUCK_PATH.epa[0] + 6} y={CV_DUCK_PATH.epa[1] + 2} fontSize="8" fontFamily={MATH_FONT} fontStyle="italic" fill={BLUE} fontWeight="600">
            i<tspan fontStyle="normal" dy="2" fontSize="5.8">pa</tspan>
          </text>
          <text x={CV_DUCK_PATH.epc[0] - 6} y={CV_DUCK_PATH.epc[1] + 4} textAnchor="end" fontSize="8" fontFamily={MATH_FONT} fontStyle="italic" fill={ROSE} fontWeight="600">
            i<tspan fontStyle="normal" dy="2" fontSize="5.8">pc</tspan>
          </text>
          <text x="115" y="107" fontSize="7.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">
            E<tspan fontStyle="normal" dy="2" fontSize="5.5">1/2</tspan>
          </text>
        </>
      );

    case 'periodic-table': {
      // Authentic 18-column x 7-period IUPAC layout + 14-column x 2-row f-block
      const cells: Array<[number, number, string]> = [];
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 18; c++) {
          if (r === 0 && c > 0 && c < 17) continue;
          if ((r === 1 || r === 2) && c > 1 && c < 12) continue;
          const color = c < 2 ? BLUE : c < 12 ? AMBER : EMERALD;
          cells.push([c, r, color]);
        }
      }
      const dx = 9.4;
      const dy = 9.4;
      const ox = 26;
      const oy = 18;
      return (
        <>
          {cells.map(([c, r, color], idx) => (
            <rect
              key={idx}
              x={ox + c * dx}
              y={oy + r * dy}
              width="7.8"
              height="7.8"
              rx="1.2"
              fill={color}
              fillOpacity="0.24"
              stroke={color}
              strokeWidth="0.75"
            />
          ))}
          {[0, 1].map((r) =>
            Array.from({ length: 14 }, (_, c) => (
              <rect
                key={`f-${r}-${c}`}
                x={ox + (c + 3) * dx}
                y={88 + r * 8.6}
                width="7.8"
                height="6.8"
                rx="1.1"
                fill={VIOLET}
                fillOpacity="0.24"
                stroke={VIOLET}
                strokeWidth="0.75"
              />
            ))
          )}
        </>
      );
    }

    case 'equation-balancer': {
      // Authentic RREF nullspace matrix [I | -v] for 2 H2 + O2 -> 2 H2O (or 3-element RREF)
      const rows: Array<Array<{ v: string; tone: string }>> = [
        [
          { v: '1', tone: BLUE },
          { v: '0', tone: FAINT },
          { v: '0', tone: FAINT },
          { v: '−2', tone: EMERALD },
        ],
        [
          { v: '0', tone: FAINT },
          { v: '1', tone: BLUE },
          { v: '0', tone: FAINT },
          { v: '−1', tone: EMERALD },
        ],
        [
          { v: '0', tone: FAINT },
          { v: '0', tone: FAINT },
          { v: '1', tone: BLUE },
          { v: '2', tone: EMERALD },
        ],
      ];
      return (
        <>
          <path d="M 52 22 L 44 22 L 44 92 L 52 92" fill="none" stroke={INK} strokeWidth="1.7" />
          <path d="M 168 22 L 176 22 L 176 92 L 168 92" fill="none" stroke={INK} strokeWidth="1.7" />
          <line x1="137" y1="26" x2="137" y2="88" stroke={MUTED} strokeWidth="1.2" strokeDasharray="3 2.5" />
          {rows.map((row, r) =>
            row.map((cell, c) => {
              const x = c < 3 ? 64 + c * 27 : 156;
              const y = 38 + r * 22;
              const isPivot = c === r;
              const isFree = c === 3;
              return (
                <g key={`${r}-${c}`}>
                  {(isPivot || isFree) && (
                    <rect
                      x={x - 10}
                      y={y - 10}
                      width="20"
                      height="15"
                      rx="3"
                      fill={cell.tone}
                      fillOpacity="0.16"
                      stroke={cell.tone}
                      strokeWidth="1"
                    />
                  )}
                  <text
                    x={x}
                    y={y + 0.5}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily={UI_FONT}
                    fill={cell.tone}
                    fontWeight={isPivot || isFree ? '700' : '500'}
                  >
                    {cell.v}
                  </text>
                </g>
              );
            })
          )}
          <text x="110" y="106" textAnchor="middle" fontSize="8" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">
            Ac = 0
          </text>
        </>
      );
    }

    case 'slater-shielding':
      return (
        <>
          <line x1="36" y1="92" x2="190" y2="92" stroke={MUTED} strokeWidth="1.2" />
          <line x1="36" y1="18" x2="36" y2="92" stroke={MUTED} strokeWidth="1.2" />
          {/* Exact Slater Z_eff(Z) across Periods 1-3 (Z=1..18) */}
          <polyline
            points={SLATER_ZEFF.polyline}
            fill="none"
            stroke={BLUE}
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <circle cx={SLATER_ZEFF.he[0]} cy={SLATER_ZEFF.he[1]} r="2.5" fill={AMBER} />
          <circle cx={SLATER_ZEFF.ne[0]} cy={SLATER_ZEFF.ne[1]} r="2.7" fill={AMBER} />
          <circle cx={SLATER_ZEFF.ar[0]} cy={SLATER_ZEFF.ar[1]} r="2.7" fill={AMBER} />
          <text x={SLATER_ZEFF.he[0]} y={SLATER_ZEFF.he[1] - 6} textAnchor="middle" fontSize="7.5" fontFamily={UI_FONT} fill={AMBER} fontWeight="700">He</text>
          <text x={SLATER_ZEFF.ne[0]} y={SLATER_ZEFF.ne[1] - 6} textAnchor="middle" fontSize="7.5" fontFamily={UI_FONT} fill={AMBER} fontWeight="700">Ne</text>
          <text x={SLATER_ZEFF.ar[0]} y={SLATER_ZEFF.ar[1] - 6} textAnchor="middle" fontSize="7.5" fontFamily={UI_FONT} fill={AMBER} fontWeight="700">Ar</text>
          <text x="31" y="25" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">
            Z<tspan fontStyle="normal" dy="2" fontSize="5.8">eff</tspan>
          </text>
          <text x="190" y="104" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">Z</text>
        </>
      );

    case 'particle-box':
      return (
        <>
          {/* Infinite potential walls */}
          <line x1="52" y1="16" x2="52" y2="96" stroke={INK} strokeWidth="2.1" />
          <line x1="168" y1="16" x2="168" y2="96" stroke={INK} strokeWidth="2.1" />
          <line x1="52" y1="96" x2="168" y2="96" stroke={INK} strokeWidth="2.1" />
          {/* Exact n^2 energy baselines (1 : 4 : 9) */}
          <line x1="52" y1={PARTICLE_BOX.y1} x2="168" y2={PARTICLE_BOX.y1} stroke={GRID} strokeWidth="1" />
          <line x1="52" y1={PARTICLE_BOX.y2} x2="168" y2={PARTICLE_BOX.y2} stroke={GRID} strokeWidth="1" />
          <line x1="52" y1={PARTICLE_BOX.y3} x2="168" y2={PARTICLE_BOX.y3} stroke={GRID} strokeWidth="1" />
          {/* Exact sin(n*pi*x/L) eigenstates */}
          <path d={PARTICLE_BOX.w1} fill="none" stroke={BLUE} strokeWidth="1.9" />
          <path d={PARTICLE_BOX.w2} fill="none" stroke={EMERALD} strokeWidth="1.9" />
          <path d={PARTICLE_BOX.w3} fill="none" stroke={ROSE} strokeWidth="1.9" />
          {/* Quantum number labels */}
          <text x="174" y={PARTICLE_BOX.y1 + 3} fontSize="7.5" fontFamily={MATH_FONT} fontStyle="italic" fill={BLUE} fontWeight="600">n=1</text>
          <text x="174" y={PARTICLE_BOX.y2 + 3} fontSize="7.5" fontFamily={MATH_FONT} fontStyle="italic" fill={EMERALD} fontWeight="600">n=2</text>
          <text x="174" y={PARTICLE_BOX.y3 + 3} fontSize="7.5" fontFamily={MATH_FONT} fontStyle="italic" fill={ROSE} fontWeight="600">n=3</text>
        </>
      );

    case 'atomic-orbitals': {
      // Exact polar contour of 3d_{z^2}: |3 cos^2(theta) - 1| with 54.7-deg nodal cones
      const { upperLobe, lowerLobe, rightTorus, leftTorus, cx, cy } = DZ2_ORBITAL;
      const dxCone = 44 * Math.sin(Math.acos(1 / Math.sqrt(3)));
      const dyCone = 44 * (1 / Math.sqrt(3));
      return (
        <>
          {/* z-axis and nodal cones at theta = 54.7 deg */}
          <line x1={cx} y1="10" x2={cx} y2="106" stroke={GRID} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1={cx - dxCone} y1={cy - dyCone} x2={cx + dxCone} y2={cy + dyCone} stroke={FAINT} strokeWidth="0.9" strokeDasharray="2.5 2.5" />
          <line x1={cx - dxCone} y1={cy + dyCone} x2={cx + dxCone} y2={cy - dyCone} stroke={FAINT} strokeWidth="0.9" strokeDasharray="2.5 2.5" />
          {/* Negative equatorial torus cross-section */}
          <path d={leftTorus} fill={ROSE} fillOpacity="0.24" stroke={ROSE} strokeWidth="1.6" />
          <path d={rightTorus} fill={ROSE} fillOpacity="0.24" stroke={ROSE} strokeWidth="1.6" />
          {/* Positive axial lobes */}
          <path d={upperLobe} fill={BLUE} fillOpacity="0.28" stroke={BLUE} strokeWidth="1.7" />
          <path d={lowerLobe} fill={BLUE} fillOpacity="0.28" stroke={BLUE} strokeWidth="1.7" />
          <circle cx={cx} cy={cy} r="2.4" fill={INK} />
          <text x={cx + 5} y="17" fontSize="8" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">z</text>
          <text x="168" y="30" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={BLUE} fontWeight="600">
            3d<tspan dy="2.5" fontSize="6">z²</tspan>
          </text>
        </>
      );
    }

    case 'morse-oscillator':
      return (
        <>
          <line x1="34" y1="94" x2="192" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <line x1="34" y1="18" x2="34" y2="94" stroke={MUTED} strokeWidth="1.2" />
          {/* Dissociation asymptote D_e */}
          <line x1="34" y1={MORSE_DATA.yDiss} x2="190" y2={MORSE_DATA.yDiss} stroke={MUTED} strokeWidth="1" strokeDasharray="3 2.5" />
          {/* Harmonic reference parabola */}
          <path d={MORSE_DATA.harmCurve} fill="none" stroke={FAINT} strokeWidth="1.2" strokeDasharray="3 2.5" />
          {/* Exact Morse potential */}
          <path d={MORSE_DATA.morseCurve} fill="none" stroke={BLUE} strokeWidth="2.1" />
          {/* Exact anharmonic levels bounded by classical turning points */}
          {MORSE_DATA.levels.map((lvl) => (
            <line
              key={lvl.v}
              x1={lvl.x1}
              y1={lvl.y}
              x2={lvl.x2}
              y2={lvl.y}
              stroke={lvl.v === 3 ? ROSE : EMERALD}
              strokeWidth="1.6"
            />
          ))}
          <text x="188" y={MORSE_DATA.yDiss - 4} textAnchor="end" fontSize="8" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">
            D<tspan fontStyle="normal" dy="2" fontSize="5.8">e</tspan>
          </text>
          <text x="190" y="105" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">r</text>
        </>
      );

    case 'molecular-geometry': {
      // Exact textbook tetrahedral (109.5 deg) AX4 wedge-dash projection
      const cx = 108;
      const cy = 58;
      const top: [number, number] = [cx, 20];
      const rightInPlane: [number, number] = [cx + 36, cy + 13]; // ~109.5 deg from vertical
      const frontWedge: [number, number] = [cx - 32, cy + 25];
      const backDash: [number, number] = [cx - 26, cy - 11];
      return (
        <>
          {/* In-plane bonds */}
          <line x1={cx} y1={cy} x2={top[0]} y2={top[1]} stroke={INK} strokeWidth="2.1" />
          <line x1={cx} y1={cy} x2={rightInPlane[0]} y2={rightInPlane[1]} stroke={INK} strokeWidth="2.1" />
          {/* Front solid wedge */}
          <polygon points={`${cx},${cy} ${frontWedge[0] - 2.5},${frontWedge[1] - 4.5} ${frontWedge[0] + 4.5},${frontWedge[1] + 2.5}`} fill={INK} />
          {/* Back hashed wedge */}
          {[0.28, 0.48, 0.68, 0.86].map((t, i) => {
            const bx = cx + t * (backDash[0] - cx);
            const by = cy + t * (backDash[1] - cy);
            const hw = 1.6 + t * 2.8;
            return (
              <line
                key={i}
                x1={bx - hw * 0.4}
                y1={by + hw}
                x2={bx + hw * 0.4}
                y2={by - hw}
                stroke={SOFT}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            );
          })}
          {/* 109.5 deg angle arc */}
          <path d={`M ${cx} ${cy - 18} A 18 18 0 0 1 ${fmt(cx + 17)} ${fmt(cy + 6)}`} fill="none" stroke={AMBER} strokeWidth="1.3" />
          <text x={cx + 21} y={cy - 14} fontSize="7.8" fontFamily={UI_FONT} fill={AMBER} fontWeight="700">109.5°</text>
          {/* Atoms */}
          <circle cx={cx} cy={cy} r="9" fill={BLUE} fillOpacity="0.24" stroke={BLUE} strokeWidth="1.9" />
          <circle cx={top[0]} cy={top[1]} r="5.5" fill={EMERALD} fillOpacity="0.3" stroke={EMERALD} strokeWidth="1.5" />
          <circle cx={rightInPlane[0]} cy={rightInPlane[1]} r="5.5" fill={ROSE} fillOpacity="0.28" stroke={ROSE} strokeWidth="1.5" />
          <circle cx={frontWedge[0]} cy={frontWedge[1]} r="6" fill={ROSE} fillOpacity="0.34" stroke={ROSE} strokeWidth="1.6" />
          <circle cx={backDash[0]} cy={backDash[1]} r="4.8" fill={ROSE} fillOpacity="0.2" stroke={ROSE} strokeWidth="1.3" />
        </>
      );
    }

    case 'molecular-orbitals': {
      // Authentic 2p homonuclear diatomic MO diagram (O2: 3 degenerate 2p AOs on each side -> 6 MOs)
      const upArrow = (x: number, y: number, color: string) => (
        <g key={`u-${x}-${y}`}>
          <line x1={x} y1={y + 4} x2={x} y2={y - 6} stroke={color} strokeWidth="1.3" />
          <polygon points={`${x},${y - 7.5} ${x - 2},${y - 4} ${x + 2},${y - 4}`} fill={color} />
        </g>
      );
      const downArrow = (x: number, y: number, color: string) => (
        <g key={`d-${x}-${y}`}>
          <line x1={x} y1={y - 6} x2={x} y2={y + 4} stroke={color} strokeWidth="1.3" />
          <polygon points={`${x},${y + 5.5} ${x - 2},${y + 2} ${x + 2},${y + 2}`} fill={color} />
        </g>
      );
      return (
        <>
          {/* Three degenerate 2p AOs on left and right */}
          {[24, 38, 52].map((x) => (
            <line key={`l-${x}`} x1={x} y1="58" x2={x + 10} y2="58" stroke={SOFT} strokeWidth="2" />
          ))}
          {[158, 172, 186].map((x) => (
            <line key={`r-${x}`} x1={x} y1="58" x2={x + 10} y2="58" stroke={SOFT} strokeWidth="2" />
          ))}
          {/* Correlation lines from 2p AOs to MOs */}
          <line x1="62" y1="58" x2="96" y2="24" stroke={GRID} strokeWidth="1" strokeDasharray="2.5 2" />
          <line x1="158" y1="58" x2="124" y2="24" stroke={GRID} strokeWidth="1" strokeDasharray="2.5 2" />
          <line x1="62" y1="58" x2="82" y2="44" stroke={GRID} strokeWidth="1" strokeDasharray="2.5 2" />
          <line x1="158" y1="58" x2="138" y2="44" stroke={GRID} strokeWidth="1" strokeDasharray="2.5 2" />
          <line x1="62" y1="58" x2="82" y2="74" stroke={GRID} strokeWidth="1" strokeDasharray="2.5 2" />
          <line x1="158" y1="58" x2="138" y2="74" stroke={GRID} strokeWidth="1" strokeDasharray="2.5 2" />
          <line x1="62" y1="58" x2="96" y2="92" stroke={GRID} strokeWidth="1" strokeDasharray="2.5 2" />
          <line x1="158" y1="58" x2="124" y2="92" stroke={GRID} strokeWidth="1" strokeDasharray="2.5 2" />
          {/* MO energy levels: sigma* (24), pi* (44), pi (74), sigma (92) */}
          <line x1="96" y1="24" x2="124" y2="24" stroke={ROSE} strokeWidth="2.1" />
          <line x1="82" y1="44" x2="104" y2="44" stroke={ROSE} strokeWidth="2.1" />
          <line x1="116" y1="44" x2="138" y2="44" stroke={ROSE} strokeWidth="2.1" />
          <line x1="82" y1="74" x2="104" y2="74" stroke={EMERALD} strokeWidth="2.1" />
          <line x1="116" y1="74" x2="138" y2="74" stroke={EMERALD} strokeWidth="2.1" />
          <line x1="96" y1="92" x2="124" y2="92" stroke={BLUE} strokeWidth="2.1" />
          {/* O2 valence 2p8 electron filling: sigma(2), pi(4), pi*(2 parallel - paramagnetic!) */}
          {upArrow(107, 92, BLUE)}
          {downArrow(113, 92, BLUE)}
          {upArrow(90, 74, EMERALD)}
          {downArrow(96, 74, EMERALD)}
          {upArrow(124, 74, EMERALD)}
          {downArrow(130, 74, EMERALD)}
          {upArrow(93, 44, ROSE)}
          {upArrow(127, 44, ROSE)}
          <text x="43" y="70" textAnchor="middle" fontSize="7.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">2p</text>
          <text x="177" y="70" textAnchor="middle" fontSize="7.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">2p</text>
        </>
      );
    }

    case 'huckel-mo': {
      // Exact benzene (C6H6) Frost circle with vertex pointing down + 6 pi-electron spin arrows
      const cx = 82;
      const cy = 58;
      const r = 34;
      const yTop = cy - r; // 24
      const yUp = cy - r / 2; // 41
      const yDn = cy + r / 2; // 75
      const yBot = cy + r; // 92
      const dx = (r * Math.sqrt(3)) / 2;
      const spinPair = (x: number, y: number, color: string) => (
        <g key={`sp-${x}-${y}`}>
          <line x1={x - 3} y1={y + 4} x2={x - 3} y2={y - 5} stroke={color} strokeWidth="1.2" />
          <polygon points={`${x - 3},${y - 6.5} ${x - 4.8},${y - 3.5} ${x - 1.2},${y - 3.5}`} fill={color} />
          <line x1={x + 3} y1={y - 5} x2={x + 3} y2={y + 4} stroke={color} strokeWidth="1.2" />
          <polygon points={`${x + 3},${y + 5.5} ${x + 1.2},${y + 2.5} ${x + 4.8},${y + 2.5}`} fill={color} />
        </g>
      );
      return (
        <>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={GRID} strokeWidth="1.3" />
          {/* Non-bonding alpha line */}
          <line x1="36" y1={cy} x2="188" y2={cy} stroke={MUTED} strokeWidth="1" strokeDasharray="3 2.5" />
          <text x="191" y={cy + 3} fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">α</text>
          {/* Inscribed benzene hexagon vertex-down */}
          <polygon
            points={`${cx},${yTop} ${fmt(cx + dx)},${yUp} ${fmt(cx + dx)},${yDn} ${cx},${yBot} ${fmt(cx - dx)},${yDn} ${fmt(cx - dx)},${yUp}`}
            fill={BLUE}
            fillOpacity="0.1"
            stroke={BLUE}
            strokeWidth="1.8"
          />
          {/* Energy levels aligned with exact Frost vertices */}
          <line x1="146" y1={yTop} x2="174" y2={yTop} stroke={ROSE} strokeWidth="2" />
          <line x1="138" y1={yUp} x2="156" y2={yUp} stroke={ROSE} strokeWidth="2" />
          <line x1="164" y1={yUp} x2="182" y2={yUp} stroke={ROSE} strokeWidth="2" />
          <line x1="138" y1={yDn} x2="156" y2={yDn} stroke={EMERALD} strokeWidth="2.1" />
          <line x1="164" y1={yDn} x2="182" y2={yDn} stroke={EMERALD} strokeWidth="2.1" />
          <line x1="146" y1={yBot} x2="174" y2={yBot} stroke={BLUE} strokeWidth="2.1" />
          {/* 6 pi electrons occupying the 3 bonding MOs */}
          {spinPair(160, yBot, BLUE)}
          {spinPair(147, yDn, EMERALD)}
          {spinPair(173, yDn, EMERALD)}
        </>
      );
    }

    case 'crystal-field': {
      // Exact octahedral barycenter rule: Delta_o = 55 px => e_g at +0.6*Delta_o (-33 px), t_2g at -0.4*Delta_o (+22 px)
      const yBary = 63;
      const yEg = yBary - 33; // 30
      const yT2g = yBary + 22; // 85
      return (
        <>
          {/* 5 degenerate spherical d-orbitals */}
          {[22, 31, 40, 49, 58].map((x) => (
            <line key={x} x1={x} y1={yBary} x2={x + 6} y2={yBary} stroke={SOFT} strokeWidth="2" />
          ))}
          {/* Barycenter dashed line */}
          <line x1="66" y1={yBary} x2="188" y2={yBary} stroke={FAINT} strokeWidth="1" strokeDasharray="3 2.5" />
          {/* Splitting guides */}
          <line x1="64" y1={yBary} x2="122" y2={yEg} stroke={GRID} strokeWidth="1" strokeDasharray="2.5 2" />
          <line x1="64" y1={yBary} x2="112" y2={yT2g} stroke={GRID} strokeWidth="1" strokeDasharray="2.5 2" />
          {/* e_g (2 orbitals at +3/5 Delta_o) */}
          <line x1="122" y1={yEg} x2="144" y2={yEg} stroke={ROSE} strokeWidth="2.3" />
          <line x1="154" y1={yEg} x2="176" y2={yEg} stroke={ROSE} strokeWidth="2.3" />
          {/* t_2g (3 orbitals at -2/5 Delta_o) */}
          <line x1="112" y1={yT2g} x2="131" y2={yT2g} stroke={BLUE} strokeWidth="2.3" />
          <line x1="140" y1={yT2g} x2="159" y2={yT2g} stroke={BLUE} strokeWidth="2.3" />
          <line x1="168" y1={yT2g} x2="187" y2={yT2g} stroke={BLUE} strokeWidth="2.3" />
          {/* Exact Delta_o double-headed span arrow */}
          <line x1="94" y1={yEg + 3} x2="94" y2={yT2g - 3} stroke={VIOLET} strokeWidth="1.5" />
          <polygon points={`94,${yEg} 91.5,${yEg + 5} 96.5,${yEg + 5}`} fill={VIOLET} />
          <polygon points={`94,${yT2g} 91.5,${yT2g - 5} 96.5,${yT2g - 5}`} fill={VIOLET} />
          <text x="89" y="57" textAnchor="end" fontSize="9" fontFamily={MATH_FONT} fill={VIOLET} fontWeight="700">
            Δ<tspan fontStyle="italic" dy="2" fontSize="6.5">o</tspan>
          </text>
          <text x="182" y={yEg + 3} fontSize="8" fontFamily={MATH_FONT} fontStyle="italic" fill={ROSE} fontWeight="600">
            e<tspan fontStyle="normal" dy="2" fontSize="5.8">g</tspan>
          </text>
          <text x="191" y={yT2g + 3} fontSize="8" fontFamily={MATH_FONT} fontStyle="italic" fill={BLUE} fontWeight="600">
            t<tspan fontStyle="normal" dy="2" fontSize="5.8">2g</tspan>
          </text>
        </>
      );
    }

    case 'hsab':
      return (
        <>
          {/* Hard (large HOMO-LUMO gap, high eta) */}
          <rect x="34" y="20" width="68" height="72" rx="6" fill={BLUE} fillOpacity="0.07" stroke={BLUE} strokeWidth="1.3" />
          <line x1="48" y1="33" x2="88" y2="33" stroke={BLUE} strokeWidth="2.1" />
          <line x1="48" y1="79" x2="88" y2="79" stroke={BLUE} strokeWidth="2.1" />
          <line x1="68" y1="37" x2="68" y2="75" stroke={BLUE} strokeWidth="1.3" strokeDasharray="2 2" />
          <polygon points="68,34 65.8,38.5 70.2,38.5" fill={BLUE} />
          <polygon points="68,78 65.8,73.5 70.2,73.5" fill={BLUE} />
          <text x="68" y="29" textAnchor="middle" fontSize="6.8" fontFamily={UI_FONT} fill={MUTED} fontWeight="600">LUMO</text>
          <text x="68" y="88" textAnchor="middle" fontSize="6.8" fontFamily={UI_FONT} fill={MUTED} fontWeight="600">HOMO</text>
          <text x="68" y="105" textAnchor="middle" fontSize="8" fontFamily={UI_FONT} fill={BLUE} fontWeight="700">
            Hard (large η)
          </text>

          {/* Soft (small HOMO-LUMO gap, high softness S) */}
          <rect x="118" y="20" width="68" height="72" rx="6" fill={AMBER} fillOpacity="0.09" stroke={AMBER} strokeWidth="1.3" />
          <line x1="132" y1="47" x2="172" y2="47" stroke={AMBER} strokeWidth="2.1" />
          <line x1="132" y1="65" x2="172" y2="65" stroke={AMBER} strokeWidth="2.1" />
          <line x1="152" y1="50" x2="152" y2="62" stroke={AMBER} strokeWidth="1.3" />
          <polygon points="152,48 149.8,52 154.2,52" fill={AMBER} />
          <polygon points="152,64 149.8,60 154.2,60" fill={AMBER} />
          <text x="152" y="43" textAnchor="middle" fontSize="6.8" fontFamily={UI_FONT} fill={MUTED} fontWeight="600">LUMO</text>
          <text x="152" y="75" textAnchor="middle" fontSize="6.8" fontFamily={UI_FONT} fill={MUTED} fontWeight="600">HOMO</text>
          <text x="152" y="105" textAnchor="middle" fontSize="8" fontFamily={UI_FONT} fill={AMBER} fontWeight="700">
            Soft (small η)
          </text>
        </>
      );

    case 'dewar-chatt-duncanson': {
      // Authentic metal d_pi (4-lobe cloverleaf with matched +/- phases) + alkene pi* antibonding lobes
      const mx = 64;
      const my = 58;
      return (
        <>
          {/* Metal d_pi lobes (filled, alternating phase matching alkene pi*) */}
          <ellipse cx={mx + 14} cy={my - 14} rx="14" ry="7" transform={`rotate(-45 ${mx + 14} ${my - 14})`} fill={BLUE} fillOpacity="0.26" stroke={BLUE} strokeWidth="1.4" />
          <ellipse cx={mx - 14} cy={my + 14} rx="14" ry="7" transform={`rotate(-45 ${mx - 14} ${my + 14})`} fill={BLUE} fillOpacity="0.26" stroke={BLUE} strokeWidth="1.4" />
          <ellipse cx={mx + 14} cy={my + 14} rx="14" ry="7" transform={`rotate(45 ${mx + 14} ${my + 14})`} fill={ROSE} fillOpacity="0.26" stroke={ROSE} strokeWidth="1.4" />
          <ellipse cx={mx - 14} cy={my - 14} rx="14" ry="7" transform={`rotate(45 ${mx - 14} ${my - 14})`} fill={ROSE} fillOpacity="0.26" stroke={ROSE} strokeWidth="1.4" />
          <circle cx={mx} cy={my} r="8" fill={SURFACE} stroke={VIOLET} strokeWidth="1.7" />
          <text x={mx} y={my + 3} textAnchor="middle" fontSize="8.8" fontFamily={UI_FONT} fill={VIOLET} fontWeight="700">M</text>

          {/* Alkene C=C bond */}
          <line x1="154" y1="36" x2="154" y2="80" stroke={INK} strokeWidth="2" />
          <line x1="160" y1="38" x2="160" y2="78" stroke={INK} strokeWidth="1.6" />
          <circle cx="157" cy="36" r="2.6" fill={INK} />
          <circle cx="157" cy="80" r="2.6" fill={INK} />

          {/* Alkene pi* phase-matched lobes (top-left blue matches M top-right blue; bottom-left rose matches M bottom-right rose) */}
          <ellipse cx="143" cy="38" rx="13" ry="6.5" transform="rotate(18 143 38)" fill={BLUE} fillOpacity="0.22" stroke={BLUE} strokeWidth="1.4" />
          <ellipse cx="143" cy="78" rx="13" ry="6.5" transform="rotate(-18 143 78)" fill={ROSE} fillOpacity="0.22" stroke={ROSE} strokeWidth="1.4" />

          {/* Sigma donation (alkene pi -> M) & pi* backbonding (M d_pi -> alkene pi*) */}
          <path d="M 140 58 L 86 58" fill="none" stroke={EMERALD} strokeWidth="1.7" />
          <polygon points="82,58 88,55.2 88,60.8" fill={EMERALD} />
          <text x="114" y="54" textAnchor="middle" fontSize="8" fontFamily={MATH_FONT} fontStyle="italic" fill={EMERALD} fontWeight="700">σ</text>

          <path d="M 88 38 Q 108 26 127 33" fill="none" stroke={BLUE} strokeWidth="1.5" />
          <polygon points="130,34.5 124,35.5 126,30" fill={BLUE} />
          <path d="M 88 78 Q 108 90 127 83" fill="none" stroke={ROSE} strokeWidth="1.5" />
          <polygon points="130,81.5 126,86 124,80.5" fill={ROSE} />
          <text x="110" y="96" textAnchor="middle" fontSize="8" fontFamily={MATH_FONT} fontStyle="italic" fill={ROSE} fontWeight="700">
            d<tspan dy="2" fontSize="5.8">π</tspan><tspan dy="-2"> → π*</tspan>
          </text>
        </>
      );
    }

    case 'thermodynamics-phase':
      return (
        <>
          <line x1="36" y1="94" x2="190" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <line x1="36" y1="18" x2="36" y2="94" stroke={MUTED} strokeWidth="1.2" />
          {/* Unmixed linear chord G_R to G_P */}
          <line x1="40" y1={GIBBS_WELL.rY} x2="184" y2={GIBBS_WELL.pY} stroke={FAINT} strokeWidth="1.1" strokeDasharray="3 2.5" />
          {/* Exact Gibbs free energy mixing curve G(xi) */}
          <path d={GIBBS_WELL.curve} fill="none" stroke={BLUE} strokeWidth="2.1" strokeLinecap="round" />
          {/* Equilibrium minimum where dG/dxi = Delta_rG = 0 */}
          <line x1={GIBBS_WELL.eqX} y1={GIBBS_WELL.eqY} x2={GIBBS_WELL.eqX} y2="94" stroke={EMERALD} strokeWidth="1.2" strokeDasharray="2.5 2.5" />
          <circle cx={GIBBS_WELL.eqX} cy={GIBBS_WELL.eqY} r="3.4" fill={EMERALD} />
          <text x={GIBBS_WELL.eqX} y={GIBBS_WELL.eqY - 8} textAnchor="middle" fontSize="8.3" fontFamily={MATH_FONT} fill={EMERALD} fontWeight="700">
            Δ<tspan fontStyle="italic" dy="2" fontSize="5.8">r</tspan><tspan fontStyle="italic" dy="-2">G</tspan> = 0
          </text>
          <text x="30" y="25" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">G</text>
          <text x="190" y="105" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">ξ</text>
        </>
      );

    case 'speciation-equilibria':
      return (
        <>
          <line x1="36" y1="92" x2="190" y2="92" stroke={MUTED} strokeWidth="1.2" />
          <line x1="36" y1="20" x2="36" y2="92" stroke={MUTED} strokeWidth="1.2" />
          {/* 0.50 fractional reference line */}
          <line x1="36" y1={SPECIATION_CURVES.yHalf} x2="190" y2={SPECIATION_CURVES.yHalf} stroke={FAINT} strokeWidth="0.9" strokeDasharray="2.5 2.5" />
          {/* Exact diprotic alpha0, alpha1, alpha2 fractions */}
          <path d={SPECIATION_CURVES.a0} fill="none" stroke={ROSE} strokeWidth="2" />
          <path d={SPECIATION_CURVES.a1} fill="none" stroke={EMERALD} strokeWidth="2" />
          <path d={SPECIATION_CURVES.a2} fill="none" stroke={BLUE} strokeWidth="2" />
          {/* Exact 50% crossing points at pKa1 and pKa2 */}
          <circle cx={SPECIATION_CURVES.x1} cy={SPECIATION_CURVES.yHalf} r="2.8" fill={INK} />
          <circle cx={SPECIATION_CURVES.x2} cy={SPECIATION_CURVES.yHalf} r="2.8" fill={INK} />
          <text x={SPECIATION_CURVES.x1} y="104" textAnchor="middle" fontSize="7.5" fontFamily={MATH_FONT} fill={MUTED} fontWeight="600">
            p<tspan fontStyle="italic">K</tspan><tspan dy="1.8" fontSize="5.5">a1</tspan>
          </text>
          <text x={SPECIATION_CURVES.x2} y="104" textAnchor="middle" fontSize="7.5" fontFamily={MATH_FONT} fill={MUTED} fontWeight="600">
            p<tspan fontStyle="italic">K</tspan><tspan dy="1.8" fontSize="5.5">a2</tspan>
          </text>
          <text x="30" y="26" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">α</text>
        </>
      );

    case 'pourbaix-diagram': {
      // Authentic Fe-H2O Pourbaix diagram (pH 0..14 -> x=38..188, E in [-1.2, +1.6] V -> y=94..20)
      const phX = (ph: number) => 38 + (ph / 14) * 150;
      const eY = (E: number) => 94 - ((E + 1.2) / 2.8) * 74;
      // Water stability lines (parallel, exact -0.059 V/pH)
      const o2Start = eY(1.23);
      const o2End = eY(1.23 - 0.059 * 14);
      const h2Start = eY(0.0);
      const h2End = eY(-0.059 * 14);
      // Key Fe phase boundaries:
      // Fe/Fe2+ horizontal at -0.44 V from pH 0 to 8.0, then slopes -0.059 V/pH to pH 14
      const xP8 = phX(8.0);
      const yFe = eY(-0.44);
      const yFe14 = eY(-0.44 - 0.059 * 6);
      // Fe2+/Fe3+ horizontal at +0.77 V from pH 0 to 2.2
      const xP2 = phX(2.2);
      const yFe3 = eY(0.77);
      // Fe3+/Fe2O3 vertical at pH 2.2 from +0.77 V up to top
      // Fe2+/Fe2O3 slopes -0.177 V/pH from (pH 2.2, +0.77 V) down to (pH 8.0, -0.44 V)
      return (
        <>
          <rect x="38" y="20" width="150" height="74" fill="none" stroke={MUTED} strokeWidth="1.1" />
          {/* Immunity (Fe) */}
          <polygon points={`38,${fmt(yFe)} ${fmt(xP8)},${fmt(yFe)} 188,${fmt(yFe14)} 188,94 38,94`} fill={EMERALD} fillOpacity="0.15" />
          {/* Corrosion (Fe2+ / Fe3+) */}
          <polygon points={`38,20 ${fmt(xP2)},20 ${fmt(xP2)},${fmt(yFe3)} ${fmt(xP8)},${fmt(yFe)} 38,${fmt(yFe)}`} fill={ROSE} fillOpacity="0.14" />
          {/* Passivation (Fe2O3 / Fe3O4) */}
          <polygon points={`${fmt(xP2)},20 188,20 188,${fmt(yFe14)} ${fmt(xP8)},${fmt(yFe)} ${fmt(xP2)},${fmt(yFe3)}`} fill={BLUE} fillOpacity="0.14" />
          {/* Parallel water stability dashed lines */}
          <line x1="38" y1={o2Start} x2="188" y2={o2End} stroke={BLUE} strokeWidth="1" strokeDasharray="3 2.5" strokeOpacity="0.85" />
          <line x1="38" y1={h2Start} x2="188" y2={h2End} stroke={BLUE} strokeWidth="1" strokeDasharray="3 2.5" strokeOpacity="0.85" />
          {/* Thermodynamic phase boundaries */}
          <polyline points={`38,${fmt(yFe)} ${fmt(xP8)},${fmt(yFe)} 188,${fmt(yFe14)}`} fill="none" stroke={INK} strokeWidth="1.6" />
          <polyline points={`38,${fmt(yFe3)} ${fmt(xP2)},${fmt(yFe3)} ${fmt(xP2)},20`} fill="none" stroke={INK} strokeWidth="1.6" />
          <line x1={xP2} y1={yFe3} x2={xP8} y2={yFe} stroke={INK} strokeWidth="1.6" />
          {/* Clean domain labels */}
          <text x="64" y="62" textAnchor="middle" fontSize="7.5" fontFamily={UI_FONT} fill={ROSE} fontWeight="700">Fe²⁺</text>
          <text x="148" y="45" textAnchor="middle" fontSize="7.5" fontFamily={UI_FONT} fill={BLUE} fontWeight="700">Fe₂O₃</text>
          <text x="112" y="88" textAnchor="middle" fontSize="7.5" fontFamily={UI_FONT} fill={EMERALD} fontWeight="700">Fe (s)</text>
          <text x="33" y="26" textAnchor="end" fontSize="8.5" fontFamily={MATH_FONT} fontStyle="italic" fill={MUTED} fontWeight="600">E</text>
          <text x="188" y="105" textAnchor="end" fontSize="8" fontFamily={UI_FONT} fill={MUTED} fontWeight="600">pH</text>
        </>
      );
    }
  }
}

export const ChemistryToolThumbnail = memo(function ChemistryToolThumbnail({
  toolId,
  className = '',
}: ChemistryToolThumbnailProps) {
  return (
    <svg
      viewBox="0 0 220 116"
      role="img"
      aria-hidden="true"
      className={`h-full w-full select-none ${className}`}
    >
      <defs>
        <pattern
          id={`grid-${toolId}`}
          width="22"
          height="22"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 22 0 L 0 0 0 22"
            fill="none"
            stroke={GRID}
            strokeWidth="0.55"
          />
        </pattern>
      </defs>
      <rect width="220" height="116" fill={`url(#grid-${toolId})`} opacity="0.5" />
      {renderSvgBody(toolId)}
    </svg>
  );
});
