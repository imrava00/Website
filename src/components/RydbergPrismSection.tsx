import { useMemo, useState } from 'react';
import { Crosshair, Eye, Power, Sparkles } from 'lucide-react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { KatexInline, KatexProse } from './KatexInline';
import { RydbergPrismViewer3D, type SpectralRay3D } from './RydbergPrismViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

type LampId = 'hydrogen' | 'deuterium' | 'helium' | 'mercury' | 'neon';
type PrismGlassId = 'sf11' | 'f2' | 'bk7';

interface SpectralLineSpec {
  nm: number;
  hex: string;
  intensity: number;
  label: string;
  transitionTex: string;
  upperN?: number;
  lowerN?: number;
}

interface LampSpec {
  id: LampId;
  name: string;
  formulaTex: string;
  plasmaHex: string;
  rydbergConstM?: number;
  note: string;
  lines: SpectralLineSpec[];
}

interface PrismGlassSpec {
  id: PrismGlassId;
  name: string;
  code: string;
  cauchyA: number;
  cauchyB: number; // um^2
  abbeV: number;
  glassHex: string;
}

const PRISM_APEX_DEG = 60;
const INCIDENCE_DEG = 56;

const PRISM_GLASSES: PrismGlassSpec[] = [
  {
    id: 'sf11',
    name: 'Dense Flint Glass (SF11)',
    code: 'SF11',
    cauchyA: 1.7385,
    cauchyB: 0.0155,
    abbeV: 25.8,
    glassHex: '#bae6fd',
  },
  {
    id: 'f2',
    name: 'Light Flint Glass (F2)',
    code: 'F2',
    cauchyA: 1.595,
    cauchyB: 0.0088,
    abbeV: 36.4,
    glassHex: '#e0f2fe',
  },
  {
    id: 'bk7',
    name: 'Borosilicate Crown (BK7)',
    code: 'BK7',
    cauchyA: 1.5046,
    cauchyB: 0.0042,
    abbeV: 64.2,
    glassHex: '#f1f5f9',
  },
];

const LAMPS: LampSpec[] = [
  {
    id: 'hydrogen',
    name: 'Hydrogen',
    formulaTex: '\\mathrm{H_2\\;(Balmer)}',
    plasmaHex: '#f43f5e',
    rydbergConstM: 1.0967758e7,
    note: 'Balmer transitions $n_i \\to 2$ with $R_{\\mathrm{H}} = R_\\infty / (1 + m_e / m_p) = 1.09678 \\times 10^7\\;\\mathrm{m^{-1}}$.',
    lines: [
      {
        nm: 656.28,
        hex: '#ef4444',
        intensity: 1.0,
        label: 'Hα (656.3 nm)',
        transitionTex: '3 \\to 2\\;(\\mathrm{H_\\alpha})',
        upperN: 3,
        lowerN: 2,
      },
      {
        nm: 486.13,
        hex: '#06b6d4',
        intensity: 0.78,
        label: 'Hβ (486.1 nm)',
        transitionTex: '4 \\to 2\\;(\\mathrm{H_\\beta})',
        upperN: 4,
        lowerN: 2,
      },
      {
        nm: 434.05,
        hex: '#6366f1',
        intensity: 0.56,
        label: 'Hγ (434.1 nm)',
        transitionTex: '5 \\to 2\\;(\\mathrm{H_\\gamma})',
        upperN: 5,
        lowerN: 2,
      },
      {
        nm: 410.17,
        hex: '#8b5cf6',
        intensity: 0.38,
        label: 'Hδ (410.2 nm)',
        transitionTex: '6 \\to 2\\;(\\mathrm{H_\\delta})',
        upperN: 6,
        lowerN: 2,
      },
    ],
  },
  {
    id: 'deuterium',
    name: 'Deuterium',
    formulaTex: '\\mathrm{D_2\\;(Isotope\\;Shift)}',
    plasmaHex: '#ec4899',
    rydbergConstM: 1.0970742e7,
    note: 'Doubled nuclear mass reduces center-of-mass motion, blue-shifting $\\mathrm{D_\\alpha}$ by $-0.18\\;\\mathrm{nm}$ relative to $\\mathrm{H_\\alpha}$.',
    lines: [
      {
        nm: 656.1,
        hex: '#ef4444',
        intensity: 1.0,
        label: 'Dα (656.1 nm)',
        transitionTex: '3 \\to 2\\;(\\mathrm{D_\\alpha})',
        upperN: 3,
        lowerN: 2,
      },
      {
        nm: 486.0,
        hex: '#06b6d4',
        intensity: 0.78,
        label: 'Dβ (486.0 nm)',
        transitionTex: '4 \\to 2\\;(\\mathrm{D_\\beta})',
        upperN: 4,
        lowerN: 2,
      },
      {
        nm: 433.93,
        hex: '#6366f1',
        intensity: 0.56,
        label: 'Dγ (433.9 nm)',
        transitionTex: '5 \\to 2\\;(\\mathrm{D_\\gamma})',
        upperN: 5,
        lowerN: 2,
      },
      {
        nm: 410.06,
        hex: '#8b5cf6',
        intensity: 0.38,
        label: 'Dδ (410.1 nm)',
        transitionTex: '6 \\to 2\\;(\\mathrm{D_\\delta})',
        upperN: 6,
        lowerN: 2,
      },
    ],
  },
  {
    id: 'helium',
    name: 'Helium',
    formulaTex: '\\mathrm{He}',
    plasmaHex: '#fb923c',
    note: 'Two-electron singlet and triplet spin manifolds produce bright yellow $D_3$ ($587.6\\;\\mathrm{nm}$) and green $501.6\\;\\mathrm{nm}$ lines.',
    lines: [
      {
        nm: 706.52,
        hex: '#dc2626',
        intensity: 0.44,
        label: 'He 706.5 nm',
        transitionTex: '3s\\;^3S \\to 2p\\;^3P',
      },
      {
        nm: 667.82,
        hex: '#ef4444',
        intensity: 0.76,
        label: 'He 667.8 nm',
        transitionTex: '3d\\;^1D \\to 2p\\;^1P',
      },
      {
        nm: 587.56,
        hex: '#f59e0b',
        intensity: 1.0,
        label: 'He D3 (587.6 nm)',
        transitionTex: '3d\\;^3D \\to 2p\\;^3P',
      },
      {
        nm: 501.57,
        hex: '#10b981',
        intensity: 0.68,
        label: 'He 501.6 nm',
        transitionTex: '3p\\;^1P \\to 2s\\;^1S',
      },
      {
        nm: 447.15,
        hex: '#3b82f6',
        intensity: 0.6,
        label: 'He 447.1 nm',
        transitionTex: '4d\\;^3D \\to 2p\\;^3P',
      },
      {
        nm: 388.86,
        hex: '#8b5cf6',
        intensity: 0.45,
        label: 'He 388.9 nm',
        transitionTex: '3p\\;^3P \\to 2s\\;^3S',
      },
    ],
  },
  {
    id: 'mercury',
    name: 'Mercury Vapor',
    formulaTex: '\\mathrm{Hg}',
    plasmaHex: '#38bdf8',
    note: 'Standard wavelength calibration lamp featuring the sharp $546.1\\;\\mathrm{nm}$ green line and $577.0/579.1\\;\\mathrm{nm}$ yellow doublet.',
    lines: [
      {
        nm: 579.07,
        hex: '#eab308',
        intensity: 0.72,
        label: 'Hg 579.1 nm',
        transitionTex: '6d\\;^1D_2 \\to 6p\\;^1P_1',
      },
      {
        nm: 576.96,
        hex: '#facc15',
        intensity: 0.68,
        label: 'Hg 577.0 nm',
        transitionTex: '6d\\;^3D_2 \\to 6p\\;^1P_1',
      },
      {
        nm: 546.07,
        hex: '#22c55e',
        intensity: 1.0,
        label: 'Hg 546.1 nm',
        transitionTex: '7s\\;^3S_1 \\to 6p\\;^3P_2',
      },
      {
        nm: 435.83,
        hex: '#4f46e5',
        intensity: 0.88,
        label: 'Hg 435.8 nm',
        transitionTex: '7s\\;^3S_1 \\to 6p\\;^3P_1',
      },
      {
        nm: 404.66,
        hex: '#9333ea',
        intensity: 0.62,
        label: 'Hg 404.7 nm',
        transitionTex: '7s\\;^3S_1 \\to 6p\\;^3P_0',
      },
    ],
  },
  {
    id: 'neon',
    name: 'Neon',
    formulaTex: '\\mathrm{Ne}',
    plasmaHex: '#f97316',
    note: 'Dense $3p \\to 3s$ transition cluster between $585\\;\\mathrm{nm}$ and $703\\;\\mathrm{nm}$ produces neon’s signature orange-red glow.',
    lines: [
      {
        nm: 703.24,
        hex: '#b91c1c',
        intensity: 0.62,
        label: 'Ne 703.2 nm',
        transitionTex: '3p\\;[1/2]_1 \\to 3s\\;[3/2]_2',
      },
      {
        nm: 650.65,
        hex: '#dc2626',
        intensity: 0.82,
        label: 'Ne 650.7 nm',
        transitionTex: '3p\\;[3/2]_2 \\to 3s\\;[3/2]_1',
      },
      {
        nm: 640.22,
        hex: '#ef4444',
        intensity: 1.0,
        label: 'Ne 640.2 nm',
        transitionTex: '3p\\;[5/2]_3 \\to 3s\\;[3/2]_2',
      },
      {
        nm: 614.31,
        hex: '#f97316',
        intensity: 0.86,
        label: 'Ne 614.3 nm',
        transitionTex: '3p\\;[3/2]_2 \\to 3s\\;[3/2]_2',
      },
      {
        nm: 585.25,
        hex: '#f59e0b',
        intensity: 0.78,
        label: 'Ne 585.2 nm',
        transitionTex: '3p\\;[1/2]_0 \\to 3s\\;[1/2]_1',
      },
      {
        nm: 540.06,
        hex: '#22c55e',
        intensity: 0.34,
        label: 'Ne 540.1 nm',
        transitionTex: '3p\\;[1/2]_0 \\to 3s\\;[3/2]_1',
      },
    ],
  },
];

function cauchyIndex(nm: number, glass: PrismGlassSpec): number {
  const um = nm / 1000;
  return glass.cauchyA + glass.cauchyB / (um * um);
}

function prismDeviationDeg(n: number): number {
  const rad = Math.PI / 180;
  const th1 = INCIDENCE_DEG * rad;
  const apex = PRISM_APEX_DEG * rad;
  const th1p = Math.asin(Math.min(0.9999, Math.sin(th1) / n));
  const th2p = apex - th1p;
  const sinTh2 = Math.min(0.9999, n * Math.sin(th2p));
  const th2 = Math.asin(sinTh2);
  return INCIDENCE_DEG + th2 / rad - PRISM_APEX_DEG;
}

function inverseIndexFromDeviation(deltaDeg: number): number {
  const rad = Math.PI / 180;
  const th1 = INCIDENCE_DEG * rad;
  const apex = PRISM_APEX_DEG * rad;
  const th2 = (deltaDeg + PRISM_APEX_DEG - INCIDENCE_DEG) * rad;
  const s1 = Math.sin(th1);
  const s2 = Math.sin(th2);
  const sinApex = Math.sin(apex);
  const cosApex = Math.cos(apex);
  const cotTerm = (s2 + s1 * cosApex) / sinApex;
  return Math.sqrt(s1 * s1 + cotTerm * cotTerm);
}

export function RydbergPrismSection() {
  const [lampId, setLampId] = useState<LampId>('hydrogen');
  const [glassId, setGlassId] = useState<PrismGlassId>('sf11');
  const [lampOn, setLampOn] = useState<boolean>(true);
  const [slitWidthMm, setSlitWidthMm] = useState<number>(0.24);
  const [telescopeAngleDeg, setTelescopeAngleDeg] = useState<number>(62.39);

  const lamp = LAMPS.find((l) => l.id === lampId) ?? LAMPS[0];
  const glass = PRISM_GLASSES.find((g) => g.id === glassId) ?? PRISM_GLASSES[0];

  const computedRays = useMemo(() => {
    return lamp.lines.map((line) => {
      const n = cauchyIndex(line.nm, glass);
      const deviationDeg = prismDeviationDeg(n);
      return {
        ...line,
        n,
        deviationDeg,
        energyEv: 1239.84193 / line.nm,
      };
    });
  }, [lamp, glass]);

  const viewerRays: SpectralRay3D[] = useMemo(
    () =>
      computedRays.map((r) => ({
        nm: r.nm,
        hex: r.hex,
        intensity: r.intensity,
        deviationDeg: r.deviationDeg,
        refractiveIndex: r.n,
      })),
    [computedRays]
  );

  const slitFwhmDeg = 0.28 + slitWidthMm * 1.1;

  const detectedLine = useMemo(() => {
    if (!lampOn) return null;
    let best: (typeof computedRays)[number] | null = null;
    let minDiff = Infinity;
    for (const ray of computedRays) {
      const d = Math.abs(ray.deviationDeg - telescopeAngleDeg);
      if (d < minDiff) {
        minDiff = d;
        best = ray;
      }
    }
    if (best && minDiff <= slitFwhmDeg * 1.15) {
      return { ray: best, angularErrorDeg: minDiff };
    }
    return null;
  }, [lampOn, computedRays, telescopeAngleDeg, slitFwhmDeg]);

  const measuredIndex = inverseIndexFromDeviation(telescopeAngleDeg);
  const mercuryPairResolved =
    lampId === 'mercury' &&
    Math.abs(computedRays[0].deviationDeg - computedRays[1].deviationDeg) > slitFwhmDeg * 0.78;

  const handleSelectLamp = (nextId: LampId) => {
    setLampId(nextId);
    const nextLamp = LAMPS.find((l) => l.id === nextId) ?? LAMPS[0];
    const firstRay = nextLamp.lines[0];
    if (firstRay) {
      setTelescopeAngleDeg(Number(prismDeviationDeg(cauchyIndex(firstRay.nm, glass)).toFixed(2)));
    }
  };

  const handleSelectGlass = (nextGlassId: PrismGlassId) => {
    setGlassId(nextGlassId);
    const nextGlass = PRISM_GLASSES.find((g) => g.id === nextGlassId) ?? PRISM_GLASSES[0];
    const targetLine = detectedLine?.ray ?? lamp.lines[0];
    if (targetLine) {
      setTelescopeAngleDeg(
        Number(prismDeviationDeg(cauchyIndex(targetLine.nm, nextGlass)).toFixed(2))
      );
    }
  };

  const handleSnapLineChange = (nmStr: string) => {
    const nm = Number(nmStr);
    const match = computedRays.find((r) => r.nm === nm);
    if (match) {
      setTelescopeAngleDeg(Number(match.deviationDeg.toFixed(2)));
    }
  };

  // Cauchy curve points across 380..720 nm for calibration plot
  const cauchySamples = useMemo(() => {
    const pts: Array<{ nm: number; n: number }> = [];
    for (let nm = 380; nm <= 720; nm += 10) {
      pts.push({ nm, n: cauchyIndex(nm, glass) });
    }
    return pts;
  }, [glass]);

  // Goniometer plate SVG geometry (34° to 82°)
  const svgW = 560;
  const svgH = 148;
  const padL = 36;
  const padR = 24;
  const minAng = 34;
  const maxAng = 82;
  const mapAngX = (deg: number) =>
    padL + ((deg - minAng) / (maxAng - minAng)) * (svgW - padL - padR);

  // Cauchy dispersion SVG geometry
  const cW = 300;
  const cH = 156;
  const cPadL = 42;
  const cPadR = 16;
  const cPadT = 16;
  const cPadB = 28;
  const cMinN = 1.48;
  const cMaxN = 1.88;
  const mapCnm = (nm: number) => cPadL + ((nm - 380) / (720 - 380)) * (cW - cPadL - cPadR);
  const mapCn = (n: number) => cPadT + (1 - (n - cMinN) / (cMaxN - cMinN)) * (cH - cPadT - cPadB);

  const selectedUpperN = detectedLine?.ray.upperN ?? (lampId === 'hydrogen' || lampId === 'deuterium' ? 3 : null);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <ToolChapterKicker toolId="rydberg-spectroscopy" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          Prism Goniometer &amp; Rydberg Spectroscopy Lab
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Disperse atomic discharge lines through a <KatexInline tex="60^\circ" /> equilateral
          prism following Cauchy dispersion <KatexInline tex="n(\lambda) = A + B/\lambda^2" />,
          align the rotating goniometer telescope on <KatexInline tex="\delta(\lambda)" />, and
          verify the Balmer Rydberg constant and <KatexInline tex="\mathrm{H/D}" /> isotope shift.
        </p>
      </div>

      {/* Main Two-Column Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Controls */}
        <div className="space-y-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:col-span-4">
          <div>
            <label
              htmlFor="ryd-lamp-select"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              1. Geissler Discharge Tube
            </label>
            <select
              id="ryd-lamp-select"
              value={lampId}
              onChange={(e) => handleSelectLamp(e.target.value as LampId)}
              className="mt-2 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer"
            >
              {LAMPS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name} ({l.lines.length} visible lines)
                </option>
              ))}
            </select>

            <div className="mt-2 flex items-center gap-2 rounded-md border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-200">
              <span
                className="h-3 w-3 rounded-sm border border-black/15 dark:border-white/20 shrink-0"
                style={{ backgroundColor: lamp.plasmaHex }}
              />
              <KatexInline tex={lamp.formulaTex} />
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              <KatexProse text={lamp.note} />
            </p>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
            <label
              htmlFor="ryd-glass-select"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              2. Dispersive Prism Medium (<KatexInline tex="A = 60^\circ" />)
            </label>
            <select
              id="ryd-glass-select"
              value={glassId}
              onChange={(e) => handleSelectGlass(e.target.value as PrismGlassId)}
              className="mt-2 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer"
            >
              {PRISM_GLASSES.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} (V = {g.abbeV})
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              Abbe number <KatexInline tex={`V_d = ${glass.abbeV.toFixed(1)}`} /> ·{' '}
              <KatexInline tex={`\\theta_1 = ${INCIDENCE_DEG}^\\circ`} />
            </p>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-3">
            <div>
              <label
                htmlFor="ryd-snap-select"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                3. Snap Telescope to Emission Line
              </label>
              <select
                id="ryd-snap-select"
                value={detectedLine ? String(detectedLine.ray.nm) : ''}
                onChange={(e) => handleSnapLineChange(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer"
              >
                <option value="" disabled>
                  Custom goniometer sweep ({telescopeAngleDeg.toFixed(2)}°)
                </option>
                {computedRays.map((ray) => (
                  <option key={`${ray.nm}-${ray.label}`} value={String(ray.nm)}>
                    {ray.label} · δ = {ray.deviationDeg.toFixed(2)}°
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                <label htmlFor="ryd-angle-slider">
                  4. Fine Goniometer Angle <KatexInline tex="\delta" />
                </label>
                <span className="font-mono text-blue-700 dark:text-blue-400 tabular-nums">
                  {telescopeAngleDeg.toFixed(2)}°
                </span>
              </div>
              <input
                id="ryd-angle-slider"
                type="range"
                min={34}
                max={82}
                step={0.05}
                value={telescopeAngleDeg}
                onChange={(e) => setTelescopeAngleDeg(Number(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                <label htmlFor="ryd-slit-slider">5. Collimator Slit Width</label>
                <span className="font-mono text-slate-700 dark:text-slate-200 tabular-nums">
                  {slitWidthMm.toFixed(2)} mm
                </span>
              </div>
              <input
                id="ryd-slit-slider"
                type="range"
                min={0.08}
                max={0.95}
                step={0.02}
                value={slitWidthMm}
                onChange={(e) => setSlitWidthMm(Number(e.target.value))}
                className="mt-1.5 w-full accent-slate-800 dark:accent-slate-400 cursor-pointer"
              />
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Narrowing the slit resolves close doublets such as <KatexInline tex="\mathrm{Hg}" />{' '}
                <KatexInline tex="577.0/579.1\;\mathrm{nm}" />.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
            <button
              type="button"
              onClick={() => setLampOn((v) => !v)}
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                lampOn
                  ? 'border-slate-900 dark:border-blue-600 bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-500'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <Power className="h-3.5 w-3.5" aria-hidden="true" />
              {lampOn ? 'High-Voltage Supply On (5 kV)' : 'Power On Discharge Lamp'}
            </button>
          </div>
        </div>

        {/* Right 3D Goniometer & Spectral Analysis */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <Viewer3DErrorBoundary viewerName="3D prism spectroscope viewer">
              <RydbergPrismViewer3D
                lampColorHex={lamp.plasmaHex}
                lampOn={lampOn}
                prismGlassHex={glass.glassHex}
                rays={viewerRays}
                telescopeAngleDeg={telescopeAngleDeg}
                slitWidthMm={slitWidthMm}
                detectedColorHex={detectedLine ? detectedLine.ray.hex : null}
              />
            </Viewer3DErrorBoundary>
          </div>

          {/* Goniometer Detector Arc */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <Eye className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                Goniometer Detector Arc (<KatexInline tex="\delta = 34^\circ\text{–}82^\circ" />)
              </span>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                {lampId === 'mercury'
                  ? mercuryPairResolved
                    ? 'Hg 577.0 / 579.1 nm doublet resolved'
                    : 'Hg yellow doublet blurred — narrow slit or use SF11'
                  : `Reticle at ${telescopeAngleDeg.toFixed(2)}°`}
              </span>
            </div>

            <div className="relative mt-3 pb-5">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full rounded-lg border border-slate-800 bg-slate-950"
                role="img"
                aria-label="Dispersed prism spectrum across goniometer angle"
              >
                {[35, 40, 45, 50, 55, 60, 65, 70, 75, 80].map((deg) => (
                  <g key={deg}>
                    <line
                      x1={mapAngX(deg)}
                      x2={mapAngX(deg)}
                      y1={14}
                      y2={114}
                      stroke="rgba(148, 163, 184, 0.14)"
                      strokeWidth="1"
                    />
                    <text
                      x={mapAngX(deg)}
                      y={132}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#94a3b8"
                    >
                      {deg}°
                    </text>
                  </g>
                ))}

                {lampOn &&
                  computedRays.map((ray, idx) => {
                    const x = mapAngX(ray.deviationDeg);
                    const pxWidth = Math.max(
                      2,
                      (slitFwhmDeg / (maxAng - minAng)) * (svgW - padL - padR)
                    );
                    return (
                      <g key={`${ray.nm}-${idx}`}>
                        <rect
                          x={x - pxWidth * 0.5}
                          y={16}
                          width={pxWidth}
                          height={96}
                          fill={ray.hex}
                          opacity={0.4 + ray.intensity * 0.6}
                          rx={1}
                        />
                        <text
                          x={x}
                          y={26 + (idx % 2) * 13}
                          textAnchor="middle"
                          fontSize="9"
                          fill={ray.hex}
                          fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                        >
                          {ray.nm.toFixed(1)}
                        </text>
                      </g>
                    );
                  })}

                <g>
                  <line
                    x1={mapAngX(telescopeAngleDeg)}
                    x2={mapAngX(telescopeAngleDeg)}
                    y1={8}
                    y2={118}
                    stroke="#f8fafc"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={mapAngX(telescopeAngleDeg)}
                    cy={64}
                    r={7}
                    fill="none"
                    stroke="#f8fafc"
                    strokeWidth="1.25"
                  />
                </g>
              </svg>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
                <KatexInline tex="\text{Deviation Angle }\delta\;(\mathrm{deg})" />
              </div>
            </div>
          </div>

          {/* Interactive Cauchy Calibration & Rydberg Energy-Level Diagrams */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Cauchy Dispersion Curve */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Cauchy Dispersion <KatexInline tex="n(\lambda)" /> ({glass.code})
                </span>
                <span className="font-mono text-[11px] text-blue-700 dark:text-blue-400">
                  <KatexInline tex={`n=${measuredIndex.toFixed(4)}`} />
                </span>
              </div>
              <svg
                viewBox={`0 0 ${cW} ${cH}`}
                className="mt-3 w-full rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60"
                role="img"
                aria-label="Cauchy refractive index dispersion curve"
              >
                {[1.5, 1.6, 1.7, 1.8].map((nVal) => (
                  <g key={nVal}>
                    <line
                      x1={cPadL}
                      x2={cW - cPadR}
                      y1={mapCn(nVal)}
                      y2={mapCn(nVal)}
                      stroke="var(--diagram-grid)"
                    />
                    <text
                      x={cPadL - 5}
                      y={mapCn(nVal) + 3}
                      textAnchor="end"
                      fontSize="9"
                      fill="var(--diagram-muted)"
                      fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                    >
                      {nVal.toFixed(2)}
                    </text>
                  </g>
                ))}
                {[400, 500, 600, 700].map((nm) => (
                  <text
                    key={nm}
                    x={mapCnm(nm)}
                    y={cH - 10}
                    textAnchor="middle"
                    fontSize="9"
                    fill="var(--diagram-muted)"
                    fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                  >
                    {nm}
                  </text>
                ))}
                <path
                  d={cauchySamples
                    .map(
                      (pt, idx) =>
                        `${idx === 0 ? 'M' : 'L'}${mapCnm(pt.nm).toFixed(1)},${mapCn(
                          pt.n
                        ).toFixed(1)}`
                    )
                    .join(' ')}
                  fill="none"
                  stroke="var(--diagram-blue)"
                  strokeWidth="2"
                />
                {lampOn &&
                  computedRays.map((ray) => (
                    <circle
                      key={ray.nm}
                      cx={mapCnm(ray.nm)}
                      cy={mapCn(ray.n)}
                      r={detectedLine?.ray.nm === ray.nm ? 5 : 3.2}
                      fill={ray.hex}
                      stroke="var(--diagram-surface)"
                      strokeWidth="1.2"
                    />
                  ))}
              </svg>
            </div>

            {/* Balmer / Hydrogenic Energy-Level Diagram */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  Balmer Levels (<KatexInline tex="E_n = -13.6/n^2\;\mathrm{eV}" />)
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {lampId === 'deuterium' ? 'Isotope Shift: -0.18 nm' : 'nᵢ → 2'}
                </span>
              </div>

              <svg
                viewBox="0 0 300 156"
                className="mt-3 w-full rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-950"
                role="img"
                aria-label="Hydrogenic Balmer energy level transitions"
              >
                {[
                  { n: 2, eEv: -3.4, y: 134, label: 'n=2 (-3.40 eV)' },
                  { n: 3, eEv: -1.51, y: 84, label: 'n=3 (-1.51 eV)' },
                  { n: 4, eEv: -0.85, y: 54, label: 'n=4 (-0.85 eV)' },
                  { n: 5, eEv: -0.54, y: 36, label: 'n=5 (-0.54 eV)' },
                  { n: 6, eEv: -0.38, y: 24, label: 'n=6 (-0.38 eV)' },
                ].map((lvl) => (
                  <g key={lvl.n}>
                    <line
                      x1={22}
                      x2={176}
                      y1={lvl.y}
                      y2={lvl.y}
                      stroke={selectedUpperN === lvl.n ? '#f8fafc' : 'rgba(148,163,184,0.45)'}
                      strokeWidth={selectedUpperN === lvl.n ? 2 : 1.1}
                    />
                    <text
                      x={184}
                      y={lvl.y + 3}
                      fontSize="9"
                      fill="#cbd5e1"
                      fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                    >
                      {lvl.label}
                    </text>
                  </g>
                ))}

                {[
                  { n: 3, x: 46, yTop: 84, hex: '#ef4444' },
                  { n: 4, x: 78, yTop: 54, hex: '#06b6d4' },
                  { n: 5, x: 110, yTop: 36, hex: '#6366f1' },
                  { n: 6, x: 142, yTop: 24, hex: '#8b5cf6' },
                ].map((tr) => {
                  const isActive = selectedUpperN === tr.n;
                  return (
                    <g key={tr.n} opacity={isActive ? 1 : 0.4}>
                      <line
                        x1={tr.x}
                        x2={tr.x}
                        y1={tr.yTop}
                        y2={130}
                        stroke={tr.hex}
                        strokeWidth={isActive ? 2.6 : 1.5}
                      />
                      <polygon
                        points={`${tr.x},134 ${tr.x - 4},126 ${tr.x + 4},126`}
                        fill={tr.hex}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed-Height Quantitative Readout Box */}
      <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Locked Spectral Line</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {detectedLine ? `${detectedLine.ray.nm.toFixed(2)} nm` : 'Off Line'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {detectedLine ? (
                <KatexInline tex={detectedLine.ray.transitionTex} />
              ) : (
                <span className="inline-flex items-center gap-1">
                  <Crosshair className="h-3 w-3" aria-hidden="true" />
                  Sweep crosshair onto a line
                </span>
              )}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Refractive Index at Crosshair</p>
            <p className="mt-1 font-mono text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {measuredIndex.toFixed(4)}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {glass.code} · <KatexInline tex={`\\delta = ${telescopeAngleDeg.toFixed(2)}^\\circ`} />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Photon Energy</p>
            <p className="mt-1 font-mono text-xl font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {detectedLine ? `${detectedLine.ray.energyEv.toFixed(3)} eV` : '—'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\Delta E = hc/\lambda" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Wavenumber / Rydberg Term</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {detectedLine ? `${(1e7 / detectedLine.ray.nm).toFixed(0)} cm⁻¹` : '—'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {lamp.rydbergConstM ? (
                <KatexInline
                  tex={`R_M = ${(lamp.rydbergConstM / 1e7).toFixed(5)}\\times 10^7\\;\\mathrm{m^{-1}}`}
                />
              ) : (
                <KatexInline tex="\tilde{\nu} = 1/\lambda" />
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
