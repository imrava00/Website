import { useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { RotateCcw } from 'lucide-react';
import { KatexInline, KatexProse } from './KatexInline';
import { LatexSelect } from './LatexSelect';
import { PiOrbitalViewer3D, type PiAtom3D, type PiBond3D } from './PiOrbitalViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

interface QuantumWellPreset {
  id: string;
  label: string;
  formulaTex: string;
  mode: 'infinite' | 'finite';
  lengthNm: number;
  v0Ev: number;
  piElectrons: number;
  note: string;
}

const WELL_PRESETS: QuantumWellPreset[] = [
  {
    id: 'butadiene',
    label: '1,3-Butadiene',
    formulaTex: '\\mathrm{C_4H_6}',
    mode: 'infinite',
    lengthNm: 0.56,
    v0Ev: 10.0,
    piElectrons: 4,
    note: 'Four $\\pi$ electrons fill $n = 1, 2$; the $\\mathrm{HOMO} \\to \\mathrm{LUMO}$ ($n = 2 \\to 3$) FEMO excitation lands in the UV near $207\\;\\mathrm{nm}$.',
  },
  {
    id: 'hexatriene',
    label: '1,3,5-Hexatriene',
    formulaTex: '\\mathrm{C_6H_8}',
    mode: 'infinite',
    lengthNm: 0.84,
    v0Ev: 10.0,
    piElectrons: 6,
    note: 'Extending conjugation to six carbons widens box length $L$, compressing the $n = 3 \\to 4$ energy gap toward $264\\;\\mathrm{nm}$.',
  },
  {
    id: 'octatetraene',
    label: 'Octatetraene',
    formulaTex: '\\mathrm{C_8H_{10}}',
    mode: 'infinite',
    lengthNm: 1.12,
    v0Ev: 10.0,
    piElectrons: 8,
    note: 'Eight $\\pi$ electrons ($n = 4 \\to 5$ transition) shift absorption past $320\\;\\mathrm{nm}$, approaching the visible violet edge.',
  },
  {
    id: 'dodecahexaene',
    label: 'Polyene Dye',
    formulaTex: '\\mathrm{C_{12}H_{14}}',
    mode: 'infinite',
    lengthNm: 1.67,
    v0Ev: 10.0,
    piElectrons: 12,
    note: 'Twelve $\\pi$ electrons ($n = 6 \\to 7$) shift $\\lambda_{\\max}$ into the visible blue–violet band near $435\\;\\mathrm{nm}$, giving a bright yellow hue.',
  },
  {
    id: 'carotene',
    label: 'Carotene Core',
    formulaTex: '\\mathrm{C_{16}H_{18}}',
    mode: 'infinite',
    lengthNm: 1.98,
    v0Ev: 10.0,
    piElectrons: 16,
    note: 'Sixteen $\\pi$ electrons fill $n = 1 \\dots 8$; the $n = 8 \\to 9$ excitation absorbs blue–cyan light near $468\\;\\mathrm{nm}$ (orange complementary color).',
  },
  {
    id: 'finite-well',
    label: 'Finite Well',
    formulaTex: 'V_0 = 8.0\\;\\mathrm{eV}',
    mode: 'finite',
    lengthNm: 0.8,
    v0Ev: 8.0,
    piElectrons: 4,
    note: 'Finite walls allow $\\psi_n(x)$ to decay exponentially into the classically forbidden barrier ($|x| > L/2$), lowering $E_n$ below the infinite-wall limit.',
  },
];

// Physical constants (SI)
const H_BAR = 1.054571817e-34; // J s
const H_PLANCK = 6.62607015e-34; // J s
const C_LIGHT = 2.99792458e8; // m/s
const M_ELECTRON = 9.1093837015e-31; // kg
const EV_TO_J = 1.602176634e-19;
const KUHN_BOND_NM = 0.139;

interface BoundState {
  n: number;
  parity: 'even' | 'odd';
  energyEv: number;
  infEnergyEv: number;
  kNmInv: number;
  kappaNmInv: number;
  tunnelProb: number;
  centerProb: number; // P(|x| <= L/4)
  uncertaintyHbar: number; // (Delta x * Delta p) / hbar
}

function evalNormalizedFinitePsi(
  xNm: number,
  halfL: number,
  kNmInv: number,
  kappaNmInv: number,
  isEven: boolean
): number {
  const zRoot = kNmInv * halfL;
  const kappaVal = kappaNmInv * halfL;
  const signFactor = isEven ? 1 : -1;
  const trigAtBound = isEven ? Math.cos(zRoot) : Math.sin(zRoot);
  const normIntegral =
    halfL * (1 + (signFactor * Math.sin(2 * zRoot)) / (2 * zRoot) + (trigAtBound * trigAtBound) / kappaVal);
  const amp = 1 / Math.sqrt(Math.max(1e-18, normIntegral));

  if (Math.abs(xNm) <= halfL) {
    return amp * (isEven ? Math.cos(kNmInv * xNm) : Math.sin(kNmInv * xNm));
  }
  const sgn = xNm < 0 && !isEven ? -1 : 1;
  return amp * sgn * trigAtBound * Math.exp(-kappaNmInv * (Math.abs(xNm) - halfL));
}

function computeCenterProbAndUncertainty(
  mode: 'infinite' | 'finite',
  n: number,
  lengthNm: number,
  kNmInv: number,
  kappaNmInv: number,
  isEven: boolean
): { centerProb: number; uncertaintyHbar: number } {
  const halfL = lengthNm / 2;

  if (mode === 'infinite') {
    // For u = x + L/2 in [0, L], |x| <= L/4 <=> u in [L/4, 3L/4]:
    // integral (2/L) sin^2(n pi u / L) du = 1/2 - sin(n pi / 2) * cos(n pi) / (n pi)
    const exactCenter = 0.5 - (Math.sin((n * Math.PI) / 2) * Math.cos(n * Math.PI)) / (n * Math.PI);
    const uncertaintyHbar = 0.5 * Math.sqrt((n * n * Math.PI * Math.PI) / 3 - 2);
    return {
      centerProb: Math.min(1, Math.max(0, exactCenter)),
      uncertaintyHbar,
    };
  }

  // Numerical Simpson/trapezoidal integration for finite well on symmetric grid
  const xSpan = halfL * 4.5;
  const steps = 400;
  const dx = (2 * xSpan) / steps;
  let totalProb = 0;
  let centerProb = 0;
  let varX = 0;
  let kineticExp = 0; // <p^2>/hbar^2 = - int psi * psi'' dx = int |psi'|^2 dx

  const vals: number[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const x = -xSpan + i * dx;
    vals.push(evalNormalizedFinitePsi(x, halfL, kNmInv, kappaNmInv, isEven));
  }

  for (let i = 0; i < steps; i += 1) {
    const xMid = -xSpan + (i + 0.5) * dx;
    const psiMid = 0.5 * (vals[i] + vals[i + 1]);
    const dPsi = (vals[i + 1] - vals[i]) / dx;
    const w = psiMid * psiMid * dx;
    totalProb += w;
    if (Math.abs(xMid) <= halfL / 2) {
      centerProb += w;
    }
    varX += xMid * xMid * w;
    kineticExp += dPsi * dPsi * dx;
  }

  const normCenter = totalProb > 0 ? centerProb / totalProb : 0;
  const sigmaX = Math.sqrt(Math.max(0, varX / Math.max(1e-12, totalProb)));
  const sigmaPoverHbar = Math.sqrt(Math.max(0, kineticExp / Math.max(1e-12, totalProb)));

  return {
    centerProb: Math.min(1, Math.max(0, normCenter)),
    uncertaintyHbar: Math.max(0.5, sigmaX * sigmaPoverHbar),
  };
}

function solveFiniteWellStates(lengthNm: number, v0Ev: number, maxStates = 12): BoundState[] {
  const aM = (lengthNm * 1e-9) / 2;
  const v0J = v0Ev * EV_TO_J;
  const z0 = (aM * Math.sqrt(2 * M_ELECTRON * v0J)) / H_BAR;
  const states: BoundState[] = [];

  if (!Number.isFinite(z0) || z0 <= 0) return states;

  const maxK = Math.ceil((2 * z0) / Math.PI) + 1;
  for (let idx = 0; idx < maxK && states.length < maxStates; idx += 1) {
    const isEven = idx % 2 === 0;
    const zMin = idx * (Math.PI / 2) + 1e-6;
    const zMaxRaw = (idx + 1) * (Math.PI / 2) - 1e-6;
    if (zMin >= z0) break;
    const zMax = Math.min(zMaxRaw, z0 - 1e-6);
    if (zMax <= zMin) continue;

    const evalF = (z: number) => {
      const radicand = Math.max(0, (z0 / z) * (z0 / z) - 1);
      const rhs = Math.sqrt(radicand);
      return isEven ? Math.tan(z) - rhs : -1 / Math.tan(z) - rhs;
    };

    const fLow = evalF(zMin);
    const fHigh = evalF(zMax);
    if (fLow * fHigh > 0) continue;

    let lo = zMin;
    let hi = zMax;
    for (let iter = 0; iter < 56; iter += 1) {
      const mid = 0.5 * (lo + hi);
      const fMid = evalF(mid);
      if (fMid === 0) {
        lo = mid;
        hi = mid;
        break;
      }
      if (fLow * fMid <= 0) {
        hi = mid;
      } else {
        lo = mid;
      }
    }

    const zRoot = 0.5 * (lo + hi);
    const energyEv = v0Ev * (zRoot / z0) * (zRoot / z0);
    const n = idx + 1;
    const lengthM = lengthNm * 1e-9;
    const infEnergyEv = (n * n * H_PLANCK * H_PLANCK) / (8 * M_ELECTRON * lengthM * lengthM * EV_TO_J);
    const kNmInv = zRoot / (lengthNm / 2);
    const kappaVal = Math.sqrt(Math.max(1e-12, z0 * z0 - zRoot * zRoot));
    const kappaNmInv = kappaVal / (lengthNm / 2);

    const trigVal = isEven ? Math.cos(zRoot) : Math.sin(zRoot);
    const signFactor = isEven ? 1 : -1;
    const insideIntegral = 1 + (signFactor * Math.sin(2 * zRoot)) / (2 * zRoot);
    const outsideIntegral = (trigVal * trigVal) / kappaVal;
    const tunnelProb = outsideIntegral / (insideIntegral + outsideIntegral);

    const { centerProb, uncertaintyHbar } = computeCenterProbAndUncertainty(
      'finite',
      n,
      lengthNm,
      kNmInv,
      kappaNmInv,
      isEven
    );

    states.push({
      n,
      parity: isEven ? 'even' : 'odd',
      energyEv,
      infEnergyEv,
      kNmInv,
      kappaNmInv,
      tunnelProb: Math.min(1, Math.max(0, tunnelProb)),
      centerProb,
      uncertaintyHbar,
    });
  }

  return states;
}

function wavelengthToHex(nm: number): { hex: string; region: string; perceivedHex: string; perceivedName: string } {
  if (nm < 200) return { hex: '#7c3aed', region: 'Vacuum UV', perceivedHex: '#f8fafc', perceivedName: 'Colorless' };
  if (nm < 380) return { hex: '#6d28d9', region: 'Ultraviolet', perceivedHex: '#f8fafc', perceivedName: 'Colorless' };
  if (nm < 450) return { hex: '#4f46e5', region: 'Violet / Blue', perceivedHex: '#fde047', perceivedName: 'Yellow' };
  if (nm < 495) return { hex: '#0284c7', region: 'Blue / Cyan', perceivedHex: '#fb923c', perceivedName: 'Orange' };
  if (nm < 570) return { hex: '#059669', region: 'Green', perceivedHex: '#e11d48', perceivedName: 'Magenta / Red' };
  if (nm < 590) return { hex: '#ca8a04', region: 'Yellow', perceivedHex: '#4f46e5', perceivedName: 'Violet' };
  if (nm < 620) return { hex: '#ea580c', region: 'Orange', perceivedHex: '#0284c7', perceivedName: 'Cyan-Blue' };
  if (nm <= 750) return { hex: '#dc2626', region: 'Red', perceivedHex: '#10b981', perceivedName: 'Blue-Green' };
  return { hex: '#991b1b', region: 'Near IR', perceivedHex: '#f8fafc', perceivedName: 'Colorless' };
}

export function ParticleBoxSection() {
  const [presetId, setPresetId] = useState<string>('butadiene');
  const [mode, setMode] = useState<'infinite' | 'finite'>('infinite');
  const [lengthNm, setLengthNm] = useState<number>(0.56);
  const [v0Ev, setV0Ev] = useState<number>(10.0);
  const [piElectrons, setPiElectrons] = useState<number>(4);
  const [selectedN, setSelectedN] = useState<number>(2);
  const [displayKind, setDisplayKind] = useState<'psi' | 'prob'>('psi');
  const [compareInfinite, setCompareInfinite] = useState<boolean>(true);
  const [syncKuhnLength, setSyncKuhnLength] = useState<boolean>(false);

  const activePreset = useMemo(
    () => WELL_PRESETS.find((p) => p.id === presetId) ?? WELL_PRESETS[0],
    [presetId]
  );

  const selectPreset = (p: QuantumWellPreset) => {
    setPresetId(p.id);
    setMode(p.mode);
    setLengthNm(p.lengthNm);
    setV0Ev(p.v0Ev);
    setPiElectrons(p.piElectrons);
    setSelectedN(Math.max(1, Math.ceil(p.piElectrons / 2)));
    setSyncKuhnLength(false);
  };

  const resetCurrent = () => {
    selectPreset(activePreset);
    setDisplayKind('psi');
    setCompareInfinite(true);
  };

  const handlePiElectronsChange = (nextPi: number) => {
    setPiElectrons(nextPi);
    if (syncKuhnLength) {
      setLengthNm(Number(Math.min(2.6, Math.max(0.4, nextPi * KUHN_BOND_NM)).toFixed(2)));
    }
  };

  const handleLengthChange = (nextLen: number) => {
    setSyncKuhnLength(false);
    setLengthNm(nextLen);
  };

  const toggleKuhnSync = () => {
    const next = !syncKuhnLength;
    setSyncKuhnLength(next);
    if (next) {
      setLengthNm(Number(Math.min(2.6, Math.max(0.4, piElectrons * KUHN_BOND_NM)).toFixed(2)));
    }
  };

  const homoN = Math.max(1, Math.ceil(piElectrons / 2));
  const lumoN = homoN + 1;

  // Generate enough states so HOMO and LUMO are always included in infinite well mode
  const states: BoundState[] = useMemo(() => {
    if (mode === 'infinite') {
      const targetCount = Math.max(5, lumoN + 1);
      const lengthM = lengthNm * 1e-9;
      return Array.from({ length: targetCount }, (_, idx) => {
        const n = idx + 1;
        const energyEv =
          (n * n * H_PLANCK * H_PLANCK) / (8 * M_ELECTRON * lengthM * lengthM * EV_TO_J);
        const { centerProb, uncertaintyHbar } = computeCenterProbAndUncertainty(
          'infinite',
          n,
          lengthNm,
          (n * Math.PI) / lengthNm,
          Infinity,
          n % 2 === 1
        );
        return {
          n,
          parity: n % 2 === 1 ? 'even' : 'odd',
          energyEv,
          infEnergyEv: energyEv,
          kNmInv: (n * Math.PI) / lengthNm,
          kappaNmInv: Infinity,
          tunnelProb: 0,
          centerProb,
          uncertaintyHbar,
        };
      });
    }
    return solveFiniteWellStates(lengthNm, v0Ev, 12);
  }, [mode, lengthNm, v0Ev, lumoN]);

  const effectiveSelectedN = useMemo(() => {
    if (states.length === 0) return 1;
    if (selectedN <= states.length) return selectedN;
    return states[states.length - 1].n;
  }, [states, selectedN]);

  const activeState = states.find((s) => s.n === effectiveSelectedN) ?? states[0];
  const homoState = states.find((s) => s.n === homoN);
  const lumoState = states.find((s) => s.n === lumoN);

  const deltaEEv =
    homoState && lumoState ? Math.max(0.001, lumoState.energyEv - homoState.energyEv) : null;
  const lambdaNm = deltaEEv !== null ? ((H_PLANCK * C_LIGHT) / (deltaEEv * EV_TO_J)) * 1e9 : null;
  const spectralInfo = lambdaNm !== null ? wavelengthToHex(lambdaNm) : null;

  // SVG plot geometry: centered around x = 0 in [-halfRange, +halfRange]
  const svgW = 700;
  const svgH = 440;
  const padL = 54;
  const padR = 112; // Room for clean non-overlapping right-side energy tags
  const padT = 26;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const xMarginFactor = mode === 'finite' ? 0.85 : 0.45;
  const xHalfNm = (lengthNm / 2) * (1 + xMarginFactor);
  const xMin = -xHalfNm;
  const xMax = xHalfNm;

  // Scale Y-axis sensibly around the highest shown level (or V0 in finite mode)
  const maxBoundEv = states.length > 0 ? states[states.length - 1].energyEv : 1;
  const eTop =
    mode === 'finite'
      ? Math.max(v0Ev * 1.24, maxBoundEv * 1.22)
      : Math.max(maxBoundEv * 1.15, 2.0);

  const xToSvg = (xNm: number) => padL + ((xNm - xMin) / (xMax - xMin)) * plotW;
  const eToSvg = (eEv: number) =>
    padT + plotH - (Math.min(eTop, Math.max(0, eEv)) / eTop) * plotH;

  // Compute waveform curves + phase-shaded polygons + interior nodes for selected state
  const waveGeometry = useMemo(() => {
    const numPts = 240;
    const halfL = lengthNm / 2;
    const ampEv = eTop * 0.082;

    return states.map((st) => {
      const isEven = st.parity === 'even';
      const a = halfL;
      const baseY = eToSvg(st.energyEv);
      const pts: { xNm: number; x: number; y: number; val: number }[] = [];

      for (let i = 0; i <= numPts; i += 1) {
        const xNm = xMin + (i / numPts) * (xMax - xMin);
        let raw = 0;

        if (mode === 'infinite') {
          if (xNm >= -halfL && xNm <= halfL) {
            raw = Math.sin((st.n * Math.PI * (xNm + halfL)) / lengthNm);
          }
        } else {
          if (Math.abs(xNm) <= halfL) {
            raw = isEven ? Math.cos(st.kNmInv * xNm) : Math.sin(st.kNmInv * xNm);
          } else {
            const boundaryVal = isEven ? Math.cos(st.kNmInv * a) : Math.sin(st.kNmInv * a);
            const sign = xNm < 0 && !isEven ? -1 : 1;
            raw = sign * boundaryVal * Math.exp(-st.kappaNmInv * (Math.abs(xNm) - a));
          }
        }

        const plotted = displayKind === 'prob' ? raw * raw : raw;
        pts.push({
          xNm,
          x: xToSvg(xNm),
          y: eToSvg(st.energyEv + plotted * ampEv),
          val: plotted,
        });
      }

      const d = pts
        .map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
        .join(' ');

      // Build fill paths for positive/negative lobes or inside-well/tunneling probability
      let posFill = '';
      let negFill = '';
      let tunnelLeftFill = '';
      let tunnelRightFill = '';

      if (st.n === effectiveSelectedN) {
        if (displayKind === 'psi') {
          const posPts = pts.map((p) => `${p.x.toFixed(1)},${(p.val >= 0 ? p.y : baseY).toFixed(1)}`);
          posFill = `M${pts[0].x.toFixed(1)},${baseY.toFixed(1)} L${posPts.join(' L')} L${pts[pts.length - 1].x.toFixed(1)},${baseY.toFixed(1)} Z`;

          const negPts = pts.map((p) => `${p.x.toFixed(1)},${(p.val <= 0 ? p.y : baseY).toFixed(1)}`);
          negFill = `M${pts[0].x.toFixed(1)},${baseY.toFixed(1)} L${negPts.join(' L')} L${pts[pts.length - 1].x.toFixed(1)},${baseY.toFixed(1)} Z`;
        } else {
          const inPts = pts.filter((p) => Math.abs(p.xNm) <= halfL + 1e-6);
          if (inPts.length > 1) {
            posFill = `M${inPts[0].x.toFixed(1)},${baseY.toFixed(1)} L${inPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L')} L${inPts[inPts.length - 1].x.toFixed(1)},${baseY.toFixed(1)} Z`;
          }
          if (mode === 'finite') {
            const leftPts = pts.filter((p) => p.xNm <= -halfL + 1e-6);
            if (leftPts.length > 1) {
              tunnelLeftFill = `M${leftPts[0].x.toFixed(1)},${baseY.toFixed(1)} L${leftPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L')} L${leftPts[leftPts.length - 1].x.toFixed(1)},${baseY.toFixed(1)} Z`;
            }
            const rightPts = pts.filter((p) => p.xNm >= halfL - 1e-6);
            if (rightPts.length > 1) {
              tunnelRightFill = `M${rightPts[0].x.toFixed(1)},${baseY.toFixed(1)} L${rightPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L')} L${rightPts[rightPts.length - 1].x.toFixed(1)},${baseY.toFixed(1)} Z`;
            }
          }
        }
      }

      // Interior nodal positions along xNm in (-halfL, halfL)
      const nodesX: number[] = [];
      if (st.n === effectiveSelectedN) {
        if (mode === 'infinite') {
          for (let k = 1; k < st.n; k += 1) {
            const xNode = -halfL + (k * lengthNm) / st.n;
            nodesX.push(xToSvg(xNode));
          }
        } else {
          // Zeros of cos(k x) or sin(k x) strictly inside (-halfL, halfL)
          if (isEven) {
            let m = 0;
            while (true) {
              const xPos = ((m + 0.5) * Math.PI) / st.kNmInv;
              if (xPos >= halfL - 1e-4) break;
              nodesX.push(xToSvg(-xPos), xToSvg(xPos));
              m += 1;
            }
          } else {
            nodesX.push(xToSvg(0));
            let m = 1;
            while (true) {
              const xPos = (m * Math.PI) / st.kNmInv;
              if (xPos >= halfL - 1e-4) break;
              nodesX.push(xToSvg(-xPos), xToSvg(xPos));
              m += 1;
            }
          }
        }
      }

      return {
        n: st.n,
        d,
        posFill,
        negFill,
        tunnelLeftFill,
        tunnelRightFill,
        nodesX,
      };
    });
  }, [states, lengthNm, mode, xMin, xMax, eTop, displayKind, effectiveSelectedN]);

  // Smart non-overlapping right-side label filter
  const visibleLabelNs = useMemo(() => {
    const priorityOrder = [
      effectiveSelectedN,
      homoN,
      lumoN,
      1,
      ...states.map((s) => s.n),
    ];
    const kept = new Set<number>();
    const keptYs: number[] = [];

    for (const n of priorityOrder) {
      if (kept.has(n)) continue;
      const st = states.find((s) => s.n === n);
      if (!st) continue;
      const y = eToSvg(st.energyEv);
      const collides = keptYs.some((ky) => Math.abs(ky - y) < 16);
      if (!collides || n === effectiveSelectedN) {
        kept.add(n);
        keptYs.push(y);
      }
    }
    return kept;
  }, [states, effectiveSelectedN, homoN, lumoN, eTop]);

  const eTicks = useMemo(() => {
    const step = eTop <= 4 ? 1 : eTop <= 10 ? 2 : eTop <= 25 ? 5 : eTop <= 60 ? 10 : 20;
    const arr: number[] = [];
    for (let v = 0; v <= eTop + 1e-6; v += step) arr.push(v);
    return arr;
  }, [eTop]);

  const xTicks = useMemo(() => {
    const halfL = lengthNm / 2;
    return [-halfL, -halfL / 2, 0, halfL / 2, halfL];
  }, [lengthNm]);

  const leftWallX = xToSvg(-lengthNm / 2);
  const rightWallX = xToSvg(lengthNm / 2);
  const zeroEY = eToSvg(0);
  const v0Y = eToSvg(v0Ev);

  // UV-Vis spectrum bar [150 .. 750 nm]
  const specMin = 150;
  const specMax = 750;
  const specPct =
    lambdaNm !== null
      ? Math.min(100, Math.max(0, ((lambdaNm - specMin) / (specMax - specMin)) * 100))
      : null;

  // 3D all-trans conjugated polyene geometry & wavefunction amplitude at each carbon
  const polyene3D = useMemo(() => {
    const nCarbons = Math.min(18, Math.max(2, piElectrons));
    const bondLen = 1.42;
    const halfAngle = Math.PI / 6; // 30 deg -> 120 deg sp2 C-C-C zig-zag
    const stepX = bondLen * Math.cos(halfAngle);
    const offsetZ = bondLen * Math.sin(halfAngle) * 0.5;
    const totalXSpan = (nCarbons - 1) * stepX;
    const halfL = lengthNm / 2;

    const atoms: PiAtom3D[] = Array.from({ length: nCarbons }, (_, i) => {
      const x = -totalXSpan / 2 + i * stepX;
      const z = i % 2 === 0 ? offsetZ : -offsetZ;
      const xWellNm = ((i + 1) / (nCarbons + 1) - 0.5) * lengthNm;
      let coeff = 0;
      if (mode === 'infinite' || !activeState) {
        coeff = Math.sin((effectiveSelectedN * Math.PI * (i + 1)) / (nCarbons + 1));
      } else {
        coeff = evalNormalizedFinitePsi(
          xWellNm,
          halfL,
          activeState.kNmInv,
          activeState.kappaNmInv,
          activeState.parity === 'even'
        );
      }
      return {
        id: i,
        label: `C${i + 1}`,
        x,
        z,
        coeff,
      };
    });

    const bonds: PiBond3D[] = Array.from({ length: nCarbons - 1 }, (_, i) => ({
      a: i,
      b: i + 1,
      isDouble: i % 2 === 0,
    }));

    return { nCarbons, atoms, bonds };
  }, [piElectrons, lengthNm, mode, activeState, effectiveSelectedN]);

  const selectedLevelBadge =
    effectiveSelectedN === homoN
      ? 'HOMO'
      : effectiveSelectedN === lumoN
        ? 'LUMO'
        : undefined;

  const polyeneMoleculeLabel =
    activePreset.piElectrons === piElectrons && activePreset.mode === mode
      ? activePreset.label
      : `Linear C${polyene3D.nCarbons} Polyene`;

  const polyeneFormulaTex =
    activePreset.piElectrons === piElectrons && activePreset.mode === mode
      ? activePreset.formulaTex
      : `\\mathrm{C_{${polyene3D.nCarbons}}H_{${polyene3D.nCarbons + 2}}}`;

  return (
    <section id="particle-box" className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <ToolChapterKicker toolId="particle-box" />
            <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
              Particle in a Box &amp; Free-Electron Polyene Model
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <KatexProse
                text={
                  'Compare infinite square-well eigenvalues $E_n = \\dfrac{n^2 h^2}{8 m_e L^2}$ with numerically solved finite-barrier eigenstates exhibiting barrier tunneling, nodal structure, and $\\mathrm{HOMO} \\to \\mathrm{LUMO}$ optical absorptions across conjugated $\\pi$ chains.'
                }
              />
            </p>
          </div>
          <button
            type="button"
            onClick={resetCurrent}
            className="inline-flex items-center gap-1.5 self-start rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Preset
          </button>
        </div>

        {/* Molecule / System Dropdown */}
        <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <label
                htmlFor="pbox-molecule-select"
                className="text-xs font-semibold uppercase tracking-wider text-slate-600 whitespace-nowrap dark:text-slate-400"
              >
                Molecule / System
              </label>
              <LatexSelect
                id="pbox-molecule-select"
                ariaLabel="Molecule or System"
                value={presetId}
                onChange={(val) => {
                  const found = WELL_PRESETS.find((p) => p.id === val);
                  if (found) selectPreset(found);
                }}
                className="min-w-[260px]"
                options={WELL_PRESETS.map((p) => ({
                  value: p.id,
                  label: (
                    <span className="inline-flex flex-wrap items-center gap-1.5">
                      <span>{p.label}</span>
                      <span className="text-slate-500 font-normal dark:text-slate-400">
                        (<KatexInline tex={`${p.piElectrons}\\pi,\\; L = ${p.lengthNm.toFixed(2)}\\;\\mathrm{nm}`} />)
                      </span>
                    </span>
                  ),
                }))}
              />
            </div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
              <KatexInline tex={polyeneFormulaTex} className="font-semibold text-slate-800 dark:text-slate-100" />
              <span className="mx-2 text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
              <span>
                <KatexInline tex={`${piElectrons}\\pi`} /> electrons
              </span>
              <span className="mx-2 text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
              <span>
                <KatexInline tex={`L = ${lengthNm.toFixed(2)}\\;\\mathrm{nm}`} />
              </span>
            </div>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            <KatexProse text={activePreset.note} />
          </p>
        </div>

        {/* Main Workbench */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-5 dark:border-slate-800 dark:bg-slate-900">
              {/* Boundary Condition Dropdown */}
              <div>
                <label
                  htmlFor="pbox-mode-select"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Potential Boundary Model
                </label>
                <select
                  id="pbox-mode-select"
                  value={mode}
                  onChange={(e) => setMode(e.target.value as 'infinite' | 'finite')}
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option value="infinite">Infinite Square Well</option>
                  <option value="finite">Finite Barrier Well</option>
                </select>
                {mode === 'finite' && (
                  <button
                    type="button"
                    onClick={() => setCompareInfinite((v) => !v)}
                    aria-pressed={compareInfinite}
                    className={`mt-2 w-full rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      compareInfinite
                        ? 'border-amber-600 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {compareInfinite ? (
                      <>
                        Comparing Infinite Limit <KatexInline tex="E_n^{\infty}" /> (On)
                      </>
                    ) : (
                      <>
                        Overlay Infinite Limit <KatexInline tex="E_n^{\infty}" />
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Well Width L */}
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                  <span>
                    Well Width <KatexInline tex="L" />
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleKuhnSync}
                      aria-pressed={syncKuhnLength}
                      title="Couple box length to conjugated Kuhn chain length"
                      className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold transition-colors cursor-pointer ${
                        syncKuhnLength
                          ? 'border-blue-700 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                          : 'border-slate-200 bg-white text-slate-500 hover:text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400 dark:hover:text-slate-200'
                      }`}
                    >
                      <KatexInline tex="L = N_\pi d" />
                    </button>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      {lengthNm.toFixed(2)} <KatexInline tex="\mathrm{nm}" />
                    </span>
                  </div>
                </div>
                <input
                  type="range"
                  min={0.4}
                  max={2.6}
                  step={0.02}
                  value={lengthNm}
                  onChange={(e) => handleLengthChange(parseFloat(e.target.value))}
                  aria-label="Box width in nanometers"
                  className="mt-2 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400 dark:text-slate-500">
                  <span>
                    0.40 <KatexInline tex="\mathrm{nm}" />
                  </span>
                  <span>
                    1.50 <KatexInline tex="\mathrm{nm}" />
                  </span>
                  <span>
                    2.60 <KatexInline tex="\mathrm{nm}" />
                  </span>
                </div>
              </div>

              {/* Finite Barrier Height V0 */}
              {mode === 'finite' && (
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                    <span>
                      Barrier Depth <KatexInline tex="V_0" />
                    </span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      {v0Ev.toFixed(1)} <KatexInline tex="\mathrm{eV}" />
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1.5}
                    max={25.0}
                    step={0.5}
                    value={v0Ev}
                    onChange={(e) => setV0Ev(parseFloat(e.target.value))}
                    aria-label="Finite barrier potential in electronvolts"
                    className="mt-2 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400 dark:text-slate-500">
                    <span>
                      1.5 <KatexInline tex="\mathrm{eV}" />
                    </span>
                    <span>
                      13.0 <KatexInline tex="\mathrm{eV}" />
                    </span>
                    <span>
                      25.0 <KatexInline tex="\mathrm{eV}" />
                    </span>
                  </div>
                </div>
              )}

              {/* Conjugated Electron Count */}
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                  <span>
                    <KatexInline tex="\pi" /> Electrons (<KatexInline tex="N_\pi" />)
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {piElectrons} <KatexInline tex="\mathrm{e^-}" />
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={16}
                  step={2}
                  value={piElectrons}
                  onChange={(e) => handlePiElectronsChange(parseInt(e.target.value, 10))}
                  aria-label="Number of pi electrons"
                  className="mt-2 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400 dark:text-slate-500">
                  <span>
                    2 (<KatexInline tex="\mathrm{C_2}" />)
                  </span>
                  <span>
                    8 (<KatexInline tex="\mathrm{C_8}" />)
                  </span>
                  <span>
                    16 (<KatexInline tex="\mathrm{C_{16}}" />)
                  </span>
                </div>
              </div>

              {/* Eigenstate Selector */}
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                  <label htmlFor="pbox-level-select">
                    Inspected Level <KatexInline tex="n" />
                  </label>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {states.length} bound {states.length === 1 ? 'state' : 'states'}
                  </span>
                </div>
                <LatexSelect
                  id="pbox-level-select"
                  ariaLabel="Inspected Level n"
                  value={String(effectiveSelectedN)}
                  onChange={(val) => setSelectedN(Number(val))}
                  className="mt-2 w-full"
                  options={states.map((st) => {
                    const roleTag = st.n === homoN ? ' [HOMO]' : st.n === lumoN ? ' [LUMO]' : '';
                    return {
                      value: String(st.n),
                      label: (
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          <KatexInline
                            tex={`n = ${st.n},\\; E_${st.n} = ${st.energyEv.toFixed(2)}\\;\\mathrm{eV}`}
                          />
                          <span className="text-slate-500 font-normal dark:text-slate-400">
                            ({st.parity}){roleTag}
                          </span>
                        </span>
                      ),
                    };
                  })}
                />
              </div>

              {/* Waveform Display Mode */}
              <div>
                <label
                  htmlFor="pbox-display-select"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Curve Overlay
                </label>
                <LatexSelect
                  id="pbox-display-select"
                  ariaLabel="Curve Overlay"
                  value={displayKind}
                  onChange={(val) => setDisplayKind(val as 'psi' | 'prob')}
                  className="mt-2 w-full"
                  options={[
                    {
                      value: 'psi',
                      label: (
                        <span>
                          Wavefunction <KatexInline tex="\psi_n(x)" />
                        </span>
                      ),
                    },
                    {
                      value: 'prob',
                      label: (
                        <span>
                          Probability Density <KatexInline tex="\psi_n^2(x)" />
                        </span>
                      ),
                    },
                  ]}
                />
              </div>
            </div>

            {/* Observables & Uncertainty Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600 space-y-2.5 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                Quantum Observables (<KatexInline tex={`n = ${effectiveSelectedN}`} />)
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Center <KatexInline tex="P(|x| \le L/4)" />
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {activeState ? `${(activeState.centerProb * 100).toFixed(1)}%` : 'N/A'}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Heisenberg <KatexInline tex="\Delta x\,\Delta p_x" />
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {activeState ? activeState.uncertaintyHbar.toFixed(2) : 'N/A'}{' '}
                    <KatexInline tex="\hbar" />
                  </p>
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 px-3.5 py-3 text-slate-900 space-y-2.5 dark:bg-slate-900 dark:text-slate-100">
                {mode === 'infinite' ? (
                  <div className="flex flex-col items-center gap-3 py-1 text-base">
                    <KatexInline tex="\displaystyle E_n = \dfrac{n^2 h^2}{8 m_e L^2}" />
                    <KatexInline tex="\displaystyle \Delta E_{\mathrm{H \to L}} = \dfrac{(N_\pi + 1)\,h^2}{8 m_e L^2}" />
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col items-center gap-2.5 py-0.5 text-sm sm:text-base">
                      <KatexInline tex="\displaystyle \tan\!\left(\dfrac{k L}{2}\right) = \dfrac{\kappa}{k}\quad(\text{even})" />
                      <KatexInline tex="\displaystyle -\cot\!\left(\dfrac{k L}{2}\right) = \dfrac{\kappa}{k}\quad(\text{odd})" />
                    </div>
                    <div className="border-t border-slate-200/80 pt-2 flex flex-wrap items-center justify-around gap-3 text-sm text-slate-800 dark:border-slate-800 dark:text-slate-200">
                      <KatexInline tex="\displaystyle k = \dfrac{\sqrt{2 m_e E_n}}{\hbar}" />
                      <KatexInline tex="\displaystyle \kappa = \dfrac{\sqrt{2 m_e (V_0 - E_n)}}{\hbar}" />
                    </div>
                    {activeState && (
                      <div className="border-t border-slate-200/80 pt-1.5 flex flex-wrap items-center justify-around gap-2 font-mono text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                        <span>
                          <KatexInline tex={`k = ${activeState.kNmInv.toFixed(2)}\\;\\mathrm{nm^{-1}}`} />
                        </span>
                        <span>
                          <KatexInline tex={`\\kappa = ${activeState.kappaNmInv.toFixed(2)}\\;\\mathrm{nm^{-1}}`} />
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>
              <p className="leading-relaxed">
                <KatexProse
                  text={
                    mode === 'infinite'
                      ? 'Centered box eigenfunctions alternate even ($\\cos$) and odd ($\\sin$) parity with $n - 1$ interior nodes and $\\langle x \\rangle = 0$.'
                      : 'Matching $\\psi_n$ and $\\psi_n\'$ at the walls $x = \\pm \\dfrac{L}{2}$ yields the transcendental equations above, where $k$ is the interior wavevector and $\\kappa$ is the barrier decay constant ($\\psi_n \\propto e^{-\\kappa |x|}$).'
                  }
                />
              </p>
            </div>
          </div>

          {/* Right Stage: 3D Orbital Structure on Top + Potential Well + Spectrum */}
          <div className="lg:col-span-8 space-y-6">
            {activeState && (
              <Viewer3DErrorBoundary viewerName="3D conjugated pi-orbital viewer" resetKey={polyeneMoleculeLabel}>
                <PiOrbitalViewer3D
                  moleculeName={polyeneMoleculeLabel}
                  formulaTex={polyeneFormulaTex}
                  levelLabelTex={`\\psi_{n=${effectiveSelectedN}}`}
                  energyTex={`E_{${effectiveSelectedN}} = ${activeState.energyEv.toFixed(2)}\\;\\mathrm{eV}`}
                  badgeText={selectedLevelBadge}
                  nodalCount={effectiveSelectedN - 1}
                  atoms={polyene3D.atoms}
                  bonds={polyene3D.bonds}
                />
              </Viewer3DErrorBoundary>
            )}

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Potential Well <KatexInline tex="V(x)" /> &amp; Eigenstates{' '}
                    <KatexInline tex={displayKind === 'psi' ? '\\psi_n(x)' : '\\psi_n^2(x)'} />
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Click any quantized level to inspect phase lobes, nodes, and barrier penetration.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-blue-700 dark:bg-blue-500" />
                    Selected <KatexInline tex={`n=${effectiveSelectedN}`} />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600 dark:bg-emerald-500" />
                    Occupied (<KatexInline tex={`n \\le ${homoN}`} />)
                  </span>
                  {mode === 'finite' && displayKind === 'prob' && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-sm bg-amber-500" />
                      Tunneling Tail
                    </span>
                  )}
                </div>
              </div>

              <div className="relative mt-4 pl-8 pb-6">
                <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 text-xs font-medium text-slate-600 whitespace-nowrap dark:text-slate-400">
                  <KatexInline tex="E\;(\mathrm{eV})" />
                </div>
                <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-600 whitespace-nowrap dark:text-slate-400">
                  <KatexInline tex="x\;(\mathrm{nm})" />
                </div>

                <svg
                  viewBox={`0 0 ${svgW} ${svgH}`}
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="1D quantum potential well energy levels and wavefunctions"
                >
                  {/* Grid lines */}
                  {eTicks.map((val) => {
                    const y = eToSvg(val);
                    return (
                      <g key={`et-${val}`}>
                        <line
                          x1={padL}
                          x2={svgW - padR}
                          y1={y}
                          y2={y}
                          stroke="var(--diagram-grid)"
                          strokeWidth={1}
                        />
                        <text
                          x={padL - 8}
                          y={y + 4}
                          textAnchor="end"
                          className="fill-slate-500 font-mono text-[11px] dark:fill-slate-400"
                        >
                          {val.toFixed(0)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Potential Barrier Shading & Walls */}
                  {mode === 'finite' ? (
                    <>
                      <rect
                        x={padL}
                        y={v0Y}
                        width={Math.max(0, leftWallX - padL)}
                        height={Math.max(0, zeroEY - v0Y)}
                        fill="var(--diagram-surface-alt)"
                      />
                      <rect
                        x={rightWallX}
                        y={v0Y}
                        width={Math.max(0, svgW - padR - rightWallX)}
                        height={Math.max(0, zeroEY - v0Y)}
                        fill="var(--diagram-surface-alt)"
                      />
                      <polyline
                        points={`${padL},${v0Y} ${leftWallX},${v0Y} ${leftWallX},${zeroEY} ${rightWallX},${zeroEY} ${rightWallX},${v0Y} ${svgW - padR},${v0Y}`}
                        fill="none"
                        stroke="var(--diagram-ink)"
                        strokeWidth={2.5}
                      />
                      <text
                        x={padL + 8}
                        y={v0Y - 8}
                        className="fill-slate-700 font-mono text-[11px] font-semibold dark:fill-slate-200"
                      >
                        V<tspan dy="3" fontSize="8.5">0</tspan>
                        <tspan dy="-3"> = {v0Ev.toFixed(1)} eV</tspan>
                      </text>
                    </>
                  ) : (
                    <>
                      <rect
                        x={padL}
                        y={padT}
                        width={Math.max(0, leftWallX - padL)}
                        height={zeroEY - padT}
                        fill="var(--diagram-surface-alt)"
                      />
                      <rect
                        x={rightWallX}
                        y={padT}
                        width={Math.max(0, svgW - padR - rightWallX)}
                        height={zeroEY - padT}
                        fill="var(--diagram-surface-alt)"
                      />
                      <polyline
                        points={`${leftWallX},${padT} ${leftWallX},${zeroEY} ${rightWallX},${zeroEY} ${rightWallX},${padT}`}
                        fill="none"
                        stroke="var(--diagram-ink)"
                        strokeWidth={2.5}
                      />
                    </>
                  )}

                  {/* Infinite-wall reference overlay in finite mode */}
                  {mode === 'finite' &&
                    compareInfinite &&
                    states.map((st) => {
                      if (st.infEnergyEv > eTop) return null;
                      const yInf = eToSvg(st.infEnergyEv);
                      return (
                        <line
                          key={`inf-ref-${st.n}`}
                          x1={leftWallX + 4}
                          x2={rightWallX - 4}
                          y1={yInf}
                          y2={yInf}
                          stroke="var(--diagram-amber)"
                          strokeWidth={1.1}
                          strokeDasharray="3 3"
                          opacity={st.n === effectiveSelectedN ? 0.9 : 0.45}
                        />
                      );
                    })}

                  {/* HOMO -> LUMO vertical excitation arrow */}
                  {homoState && lumoState && (
                    <g>
                      <line
                        x1={rightWallX - 24}
                        x2={rightWallX - 24}
                        y1={eToSvg(homoState.energyEv)}
                        y2={eToSvg(lumoState.energyEv) + 6}
                        stroke="var(--diagram-amber)"
                        strokeWidth={2}
                        strokeDasharray="4 3"
                      />
                      <polygon
                        points={`${rightWallX - 24},${eToSvg(lumoState.energyEv)} ${rightWallX - 28},${eToSvg(lumoState.energyEv) + 8} ${rightWallX - 20},${eToSvg(lumoState.energyEv) + 8}`}
                        fill="var(--diagram-amber)"
                      />
                    </g>
                  )}

                  {/* Eigenstates, Wavefunction Fills, Curves, Nodes & Spin Arrows */}
                  {states.map((st) => {
                    const y = eToSvg(st.energyEv);
                    const isSel = st.n === effectiveSelectedN;
                    const geom = waveGeometry.find((c) => c.n === st.n);
                    const electronsHere = Math.max(0, Math.min(2, piElectrons - (st.n - 1) * 2));
                    const isHomo = st.n === homoN;
                    const isLumo = st.n === lumoN;
                    const showTag = visibleLabelNs.has(st.n);

                    return (
                      <g
                        key={`st-${st.n}`}
                        onClick={() => setSelectedN(st.n)}
                        className="cursor-pointer"
                      >
                        {/* Invisible comfortable click target */}
                        <rect
                          x={leftWallX}
                          y={y - 8}
                          width={Math.max(10, rightWallX - leftWallX)}
                          height={16}
                          fill="transparent"
                        />

                        {/* Shaded phase / density fills for selected eigenstate */}
                        {isSel && geom?.posFill && (
                          <path
                            d={geom.posFill}
                            fill={
                              displayKind === 'psi'
                                ? 'rgba(59, 130, 246, 0.2)'
                                : 'rgba(14, 165, 233, 0.22)'
                            }
                          />
                        )}
                        {isSel && geom?.negFill && displayKind === 'psi' && (
                          <path d={geom.negFill} fill="rgba(244, 63, 94, 0.2)" />
                        )}
                        {isSel && geom?.tunnelLeftFill && (
                          <path d={geom.tunnelLeftFill} fill="rgba(245, 158, 11, 0.34)" />
                        )}
                        {isSel && geom?.tunnelRightFill && (
                          <path d={geom.tunnelRightFill} fill="rgba(245, 158, 11, 0.34)" />
                        )}

                        {/* Energy baseline */}
                        <line
                          x1={leftWallX}
                          x2={rightWallX}
                          y1={y}
                          y2={y}
                          stroke={isSel ? 'var(--diagram-blue)' : electronsHere > 0 ? 'var(--diagram-emerald)' : 'var(--diagram-faint)'}
                          strokeWidth={isSel ? 1.8 : 1.15}
                          strokeDasharray={isSel ? undefined : '5 4'}
                        />

                        {/* Wavefunction / probability curve */}
                        {geom && (
                          <path
                            d={geom.d}
                            fill="none"
                            stroke={isSel ? 'var(--diagram-blue)' : electronsHere > 0 ? 'var(--diagram-emerald)' : 'var(--diagram-faint)'}
                            strokeWidth={isSel ? 2.5 : 1.1}
                            opacity={isSel ? 1 : 0.45}
                          />
                        )}

                        {/* Interior nodal circles on selected baseline */}
                        {isSel &&
                          geom?.nodesX.map((nx, idx) => (
                            <circle
                              key={`node-${st.n}-${idx}`}
                              cx={nx}
                              cy={y}
                              r={3.5}
                              fill="var(--diagram-surface)"
                              stroke="var(--diagram-blue)"
                              strokeWidth={1.6}
                            />
                          ))}

                        {/* Electron spin arrows */}
                        {electronsHere >= 1 && (
                          <g transform={`translate(${leftWallX + 14}, ${y})`}>
                            <line
                              x1={0}
                              y1={6}
                              x2={0}
                              y2={-7}
                              stroke="var(--diagram-ink)"
                              strokeWidth={1.6}
                            />
                            <polygon points="0,-9 -3,-4 3,-4" fill="var(--diagram-ink)" />
                          </g>
                        )}
                        {electronsHere === 2 && (
                          <g transform={`translate(${leftWallX + 24}, ${y})`}>
                            <line
                              x1={0}
                              y1={-6}
                              x2={0}
                              y2={7}
                              stroke="var(--diagram-ink)"
                              strokeWidth={1.6}
                            />
                            <polygon points="0,9 -3,4 3,4" fill="var(--diagram-ink)" />
                          </g>
                        )}

                        {/* Collision-filtered right-side label */}
                        {showTag && (
                          <text
                            x={svgW - padR + 8}
                            y={y + 4}
                            className={`font-mono text-[10.5px] ${
                              isSel ? 'fill-blue-700 font-bold dark:fill-blue-400' : 'fill-slate-600 dark:fill-slate-400'
                            }`}
                          >
                            n={st.n} ({st.energyEv.toFixed(2)} eV)
                            {isHomo ? ' H' : isLumo ? ' L' : ''}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* X-axis ticks */}
                  {xTicks.map((xVal, i) => {
                    const px = xToSvg(xVal);
                    const label = Math.abs(xVal) < 1e-6 ? '0' : xVal.toFixed(2);
                    return (
                      <g key={`xt-${i}`}>
                        <line
                          x1={px}
                          x2={px}
                          y1={zeroEY}
                          y2={zeroEY + 5}
                          stroke="var(--diagram-muted)"
                          strokeWidth={1.2}
                        />
                        <text
                          x={px}
                          y={zeroEY + 18}
                          textAnchor="middle"
                          className="fill-slate-500 font-mono text-[10.5px] dark:fill-slate-400"
                        >
                          {label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Optical UV-Vis Absorption Strip */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Optical Transition Spectrum (<KatexInline tex={`n=${homoN} \\to ${lumoN}`} />)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <KatexProse
                      text={
                        'Free-electron molecular orbital (FEMO) $\\lambda_{\\max} = \\dfrac{hc}{\\Delta E_{\\mathrm{H} \\to \\mathrm{L}}}$ across $150\\text{–}750\\;\\mathrm{nm}$.'
                      }
                    />
                  </p>
                </div>
                {spectralInfo && lambdaNm !== null ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
                      <span
                        className="h-3 w-3 rounded-sm border border-slate-300 dark:border-slate-600"
                        style={{ backgroundColor: spectralInfo.hex }}
                      />
                      <span>Absorbs {spectralInfo.region}</span>
                      <span className="font-mono text-slate-600 tabular-nums dark:text-slate-400">
                        ({lambdaNm.toFixed(1)} <KatexInline tex="\mathrm{nm}" />)
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                      <span
                        className="h-3 w-3 rounded-sm border border-slate-300 dark:border-slate-600"
                        style={{ backgroundColor: spectralInfo.perceivedHex }}
                      />
                      <span>Appears {spectralInfo.perceivedName}</span>
                    </div>
                  </div>
                ) : (
                  <span className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
                    <KatexInline tex={`n=${lumoN}`} /> lies above barrier <KatexInline tex="V_0" /> (unbound continuum)
                  </span>
                )}
              </div>

              <div className="mt-4">
                <div className="relative h-7 w-full overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        'linear-gradient(90deg, #ede9fe 0%, #ddd6fe 38%, #6d28d9 41%, #2563eb 50%, #10b981 63%, #eab308 72%, #ea580c 79%, #dc2626 95%, #7f1d1d 100%)',
                    }}
                  />
                  {specPct !== null && (
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-slate-950 dark:bg-white"
                      style={{ left: `${specPct}%` }}
                    />
                  )}
                </div>
                <div className="mt-1.5 flex justify-between font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  <span>
                    150 <KatexInline tex="\mathrm{nm}" /> (UV)
                  </span>
                  <span>
                    380 <KatexInline tex="\mathrm{nm}" /> (Violet Edge)
                  </span>
                  <span>
                    550 <KatexInline tex="\mathrm{nm}" /> (Green)
                  </span>
                  <span>
                    750 <KatexInline tex="\mathrm{nm}" /> (Red)
                  </span>
                </div>
              </div>
            </div>

            {/* 4-Column Quantitative KPI Grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Selected <KatexInline tex={`E_${effectiveSelectedN}`} />
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {activeState ? activeState.energyEv.toFixed(3) : 'N/A'}{' '}
                  <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                    <KatexInline tex="\mathrm{eV}" />
                  </span>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Gap <KatexInline tex="\Delta E_{\mathrm{H \to L}}" />
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {deltaEEv !== null ? deltaEEv.toFixed(3) : 'Unbound'}{' '}
                  {deltaEEv !== null && (
                    <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                      <KatexInline tex="\mathrm{eV}" />
                    </span>
                  )}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  <KatexInline tex="\lambda_{\max}" /> Prediction
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                  {lambdaNm !== null ? lambdaNm.toFixed(1) : 'Continuum'}{' '}
                  {lambdaNm !== null && (
                    <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                      <KatexInline tex="\mathrm{nm}" />
                    </span>
                  )}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {mode === 'finite' ? (
                    <>
                      Tunneling <KatexInline tex="P(|x| > L/2)" />
                    </>
                  ) : (
                    <>
                      Interior Nodes (<KatexInline tex="n - 1" />)
                    </>
                  )}
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {mode === 'finite' && activeState
                    ? `${(activeState.tunnelProb * 100).toFixed(2)}%`
                    : `${effectiveSelectedN - 1}`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
