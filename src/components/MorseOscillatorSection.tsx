import { useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { RotateCcw } from 'lucide-react';
import { KatexInline, KatexProse } from './KatexInline';
import { LatexSelect } from './LatexSelect';

interface DiatomicPreset {
  id: string;
  formula: string;
  formulaTex: string;
  isoFormula: string;
  isoFormulaTex: string;
  name: string;
  m1: number;
  m2: number;
  m1Iso: number;
  reAng: number;
  deKjMol: number;
  forceConstNm: number;
  note: string;
}

const DIATOMIC_PRESETS: DiatomicPreset[] = [
  {
    id: 'hcl',
    formula: 'HCl',
    formulaTex: '\\mathrm{H^{35}Cl}',
    isoFormula: 'DCl',
    isoFormulaTex: '\\mathrm{D^{35}Cl}',
    name: 'Hydrogen Chloride',
    m1: 1.007825,
    m2: 34.96885,
    m1Iso: 2.014102,
    reAng: 1.2746,
    deKjMol: 445.0,
    forceConstNm: 516.3,
    note: 'Large proton-to-chlorine mass asymmetry produces prominent fundamental and overtone IR bands near $2886\\;\\mathrm{cm^{-1}}$.',
  },
  {
    id: 'h2',
    formula: 'H₂',
    formulaTex: '\\mathrm{H_2}',
    isoFormula: 'D₂',
    isoFormulaTex: '\\mathrm{D_2}',
    name: 'Dihydrogen',
    m1: 1.007825,
    m2: 1.007825,
    m1Iso: 2.014102,
    reAng: 0.7414,
    deKjMol: 458.0,
    forceConstNm: 575.1,
    note: 'Extremely small reduced mass yields the highest vibrational spacing and largest zero-point energy difference upon deuteration.',
  },
  {
    id: 'co',
    formula: 'CO',
    formulaTex: '\\mathrm{^{12}C^{16}O}',
    isoFormula: '¹³CO',
    isoFormulaTex: '\\mathrm{^{13}C^{16}O}',
    name: 'Carbon Monoxide',
    m1: 12.0,
    m2: 15.99491,
    m1Iso: 13.00335,
    reAng: 1.1283,
    deKjMol: 1076.5,
    forceConstNm: 1902.0,
    note: 'Triple-bond stiffness gives a deep potential well and a narrow harmonic-like spacing near $2143\\;\\mathrm{cm^{-1}}$.',
  },
  {
    id: 'n2',
    formula: 'N₂',
    formulaTex: '\\mathrm{^{14}N_2}',
    isoFormula: '¹⁵N¹⁴N',
    isoFormulaTex: '\\mathrm{^{15}N^{14}N}',
    name: 'Dinitrogen',
    m1: 14.00307,
    m2: 14.00307,
    m1Iso: 15.00011,
    reAng: 1.0977,
    deKjMol: 945.4,
    forceConstNm: 2294.0,
    note: 'Strong covalent triple bond binds over 50 vibrational states within a narrow anharmonic manifold.',
  },
  {
    id: 'i2',
    formula: 'I₂',
    formulaTex: '\\mathrm{^{127}I_2}',
    isoFormula: 'IBr',
    isoFormulaTex: '\\mathrm{^{127}I^{79}Br}',
    name: 'Diiodine',
    m1: 126.9045,
    m2: 126.9045,
    m1Iso: 78.9183,
    reAng: 2.666,
    deKjMol: 151.0,
    forceConstNm: 172.0,
    note: 'Heavy atoms and weak bonding produce closely spaced levels ($214\\;\\mathrm{cm^{-1}}$) that rapidly converge toward dissociation.',
  },
];

const H_PLANCK = 6.62607015e-34;
const C_LIGHT = 2.99792458e8;
const NA_AVOGADRO = 6.02214076e23;
const AMU_KG = 1.6605390666e-27;
const KJ_MOL_TO_CM_INV = 1000 / (NA_AVOGADRO * H_PLANCK * C_LIGHT * 100);

function hermiteNormalized(v: number, y: number): number {
  if (v === 0) return Math.pow(Math.PI, -0.25) * Math.exp(-0.5 * y * y);
  let hPrev = 1;
  let hCurr = 2 * y;
  if (v === 1) {
    return Math.pow(Math.PI, -0.25) * Math.SQRT1_2 * hCurr * Math.exp(-0.5 * y * y);
  }
  for (let k = 2; k <= v; k += 1) {
    const hNext = 2 * y * hCurr - 2 * (k - 1) * hPrev;
    hPrev = hCurr;
    hCurr = hNext;
  }
  let fact = 1;
  for (let k = 2; k <= v; k += 1) fact *= k;
  const norm = 1 / Math.sqrt(Math.pow(2, v) * fact * Math.sqrt(Math.PI));
  return norm * hCurr * Math.exp(-0.5 * y * y);
}

function computeMorseEigenvalueProfile(
  rGrid: number[],
  re: number,
  aAngInv: number,
  lambda: number,
  v: number
): number[] {
  const alpha = 2 * lambda - 2 * v - 1;
  if (alpha <= 0) return rGrid.map(() => 0);

  const zVals = rGrid.map((r) => 2 * lambda * Math.exp(-aAngInv * (r - re)));
  const logEnv = zVals.map((z) => 0.5 * alpha * Math.log(Math.max(z, 1e-12)) - 0.5 * z);
  const maxLog = Math.max(...logEnv);

  const raw = zVals.map((z, idx) => {
    let lPrev = 1;
    let lCurr = 1 + alpha - z;
    let lagVal = v === 0 ? lPrev : lCurr;
    if (v >= 2) {
      for (let k = 2; k <= v; k += 1) {
        const lNext = ((2 * k - 1 + alpha - z) * lCurr - (k - 1 + alpha) * lPrev) / k;
        lPrev = lCurr;
        lCurr = lNext;
      }
      lagVal = lCurr;
    }
    return lagVal * Math.exp(logEnv[idx] - maxLog);
  });

  const maxAbs = Math.max(1e-12, ...raw.map((val) => Math.abs(val)));
  return raw.map((val) => val / maxAbs);
}

export function MorseOscillatorSection() {
  const [presetId, setPresetId] = useState<string>('hcl');
  const [isotopicSub, setIsotopicSub] = useState<boolean>(false);
  const [deKjMol, setDeKjMol] = useState<number>(445.0);
  const [forceConstNm, setForceConstNm] = useState<number>(516.3);
  const [reAng, setReAng] = useState<number>(1.2746);
  const [selectedV, setSelectedV] = useState<number>(2);
  const [showHarmonic, setShowHarmonic] = useState<boolean>(true);
  const [showProbability, setShowProbability] = useState<boolean>(false);

  const activePreset = useMemo(
    () => DIATOMIC_PRESETS.find((p) => p.id === presetId) ?? DIATOMIC_PRESETS[0],
    [presetId]
  );

  const selectPreset = (preset: DiatomicPreset) => {
    setPresetId(preset.id);
    setDeKjMol(preset.deKjMol);
    setForceConstNm(preset.forceConstNm);
    setReAng(preset.reAng);
    setIsotopicSub(false);
    setSelectedV(2);
  };

  const physics = useMemo(() => {
    const mA = isotopicSub ? activePreset.m1Iso : activePreset.m1;
    const mB = activePreset.id === 'h2' && isotopicSub ? activePreset.m1Iso : activePreset.m2;
    const muAmu = (mA * mB) / (mA + mB);
    const muKg = muAmu * AMU_KG;

    const deCmInv = deKjMol * KJ_MOL_TO_CM_INV;
    const deJoules = (deKjMol * 1000) / NA_AVOGADRO;

    // Harmonic wavenumber nu_e = (1 / 2 pi c) * sqrt(k / mu) in cm^-1
    const omegaRad = Math.sqrt(forceConstNm / muKg);
    const nuECmInv = omegaRad / (2 * Math.PI * C_LIGHT * 100);

    // Morse stiffness parameter a = sqrt(k / (2 D_e)) in Angstrom^-1
    const aMInv = Math.sqrt(forceConstNm / (2 * deJoules));
    const aAngInv = aMInv * 1e-10;

    // Anharmonicity constant nu_e * chi_e = nu_e^2 / (4 D_e)
    const nuEChiECmInv = (nuECmInv * nuECmInv) / (4 * deCmInv);
    const chiE = nuEChiECmInv / nuECmInv;
    const lambda = 1 / (2 * chiE);
    const vMaxBound = Math.max(0, Math.floor(lambda - 0.5));

    const levels: Array<{ v: number; morseCm: number; harmonicCm: number }> = [];
    const maxDisplayV = Math.min(vMaxBound, 18);
    for (let v = 0; v <= maxDisplayV; v += 1) {
      const nPlusHalf = v + 0.5;
      const morseCm = nuECmInv * nPlusHalf - nuEChiECmInv * nPlusHalf * nPlusHalf;
      const harmonicCm = nuECmInv * nPlusHalf;
      if (morseCm <= deCmInv) {
        levels.push({ v, morseCm, harmonicCm });
      }
    }

    const zpeCmInv = levels[0]?.morseCm ?? 0.5 * nuECmInv;
    const d0KjMol = ((deCmInv - zpeCmInv) / KJ_MOL_TO_CM_INV);
    const fundamentalCmInv =
      levels.length >= 2 ? levels[1].morseCm - levels[0].morseCm : nuECmInv - 2 * nuEChiECmInv;

    const clampedV = Math.min(selectedV, Math.max(0, levels.length - 1));

    // IR absorption lines from v = 0 -> v' (fundamental + overtones)
    const irTransitions = [1, 2, 3]
      .filter((dv) => dv < levels.length)
      .map((dv) => {
        const deltaECm = levels[dv].morseCm - levels[0].morseCm;
        const relIntensity = dv === 1 ? 1.0 : dv === 2 ? 0.14 : 0.025;
        return {
          label: `0 -> ${dv}`,
          dv,
          wavenumberCm: deltaECm,
          relIntensity,
        };
      });

    return {
      muAmu,
      muKg,
      deCmInv,
      nuECmInv,
      nuEChiECmInv,
      chiE,
      lambda,
      aAngInv,
      vMaxBound,
      levels,
      clampedV,
      zpeCmInv,
      d0KjMol,
      fundamentalCmInv,
      irTransitions,
    };
  }, [activePreset, isotopicSub, deKjMol, forceConstNm, selectedV]);

  // Build SVG Potential Energy Surface & Wavefunction curves
  const chartData = useMemo(() => {
    const { deCmInv, aAngInv, lambda, levels, clampedV, nuECmInv, muKg } = physics;
    const rMin = Math.max(0.32, reAng * 0.58);
    const rMax = Math.min(5.2, reAng + 3.2 / Math.max(0.8, aAngInv));
    const samples = 140;
    const rGrid: number[] = [];
    for (let i = 0; i <= samples; i += 1) {
      rGrid.push(rMin + ((rMax - rMin) * i) / samples);
    }

    const yMaxCm = deCmInv * 1.24;
    const padL = 62;
    const padR = 24;
    const padT = 24;
    const padB = 42;
    const W = 680;
    const H = 370;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const toX = (r: number) => padL + ((r - rMin) / (rMax - rMin)) * plotW;
    const toY = (eCm: number) =>
      padT + plotH - Math.min(1.06, Math.max(-0.02, eCm / yMaxCm)) * plotH;

    const morsePts = rGrid.map((r) => {
      const term = 1 - Math.exp(-aAngInv * (r - reAng));
      const vCm = deCmInv * term * term;
      return `${toX(r).toFixed(1)},${toY(vCm).toFixed(1)}`;
    });

    const harmonicPts = rGrid.map((r) => {
      const drM = (r - reAng) * 1e-10;
      const vJ = 0.5 * forceConstNm * drM * drM;
      const vCm = vJ / (H_PLANCK * C_LIGHT * 100);
      return `${toX(r).toFixed(1)},${toY(vCm).toFixed(1)}`;
    });

    // Selected level wavefunction overlay
    const levelObj = levels[clampedV] ?? levels[0];
    const psiMorseRaw = computeMorseEigenvalueProfile(rGrid, reAng, aAngInv, lambda, clampedV);

    const alphaHarm = Math.sqrt(
      (2 * Math.PI * C_LIGHT * 100 * nuECmInv * muKg) / (H_PLANCK / (2 * Math.PI))
    );
    const psiHarmRaw = rGrid.map((r) =>
      hermiteNormalized(clampedV, alphaHarm * ((r - reAng) * 1e-10))
    );
    const maxHarm = Math.max(1e-12, ...psiHarmRaw.map((v) => Math.abs(v)));
    const psiHarmNorm = psiHarmRaw.map((v) => v / maxHarm);

    const ampCm = Math.max(deCmInv * 0.085, (levels[1]?.morseCm ?? deCmInv * 0.1) * 0.42);
    const psiMorsePts = rGrid.map((r, i) => {
      const val = showProbability ? psiMorseRaw[i] * psiMorseRaw[i] : psiMorseRaw[i];
      const ePos = levelObj.morseCm + val * ampCm;
      return `${toX(r).toFixed(1)},${toY(ePos).toFixed(1)}`;
    });

    const psiHarmPts = rGrid.map((r, i) => {
      const val = showProbability ? psiHarmNorm[i] * psiHarmNorm[i] : psiHarmNorm[i];
      const ePos = levelObj.harmonicCm + val * ampCm;
      return `${toX(r).toFixed(1)},${toY(ePos).toFixed(1)}`;
    });

    // Classical turning points for each bound level
    const levelLines = levels.map((lvl) => {
      const ratio = Math.sqrt(Math.min(0.9999, lvl.morseCm / deCmInv));
      const rInner = reAng - Math.log(1 + ratio) / aAngInv;
      const rOuter = reAng - Math.log(Math.max(1e-4, 1 - ratio)) / aAngInv;
      return {
        ...lvl,
        y: toY(lvl.morseCm),
        yHarm: toY(lvl.harmonicCm),
        x1: toX(Math.max(rMin, rInner)),
        x2: toX(Math.min(rMax, rOuter)),
      };
    });

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      rMin,
      rMax,
      yMaxCm,
      toX,
      toY,
      morsePath: `M ${morsePts.join(' L ')}`,
      harmonicPath: `M ${harmonicPts.join(' L ')}`,
      psiMorsePath: `M ${psiMorsePts.join(' L ')}`,
      psiHarmPath: `M ${psiHarmPts.join(' L ')}`,
      levelLines,
      levelObj,
    };
  }, [physics, reAng, forceConstNm, showProbability]);

  const activeDisplayTex = isotopicSub ? activePreset.isoFormulaTex : activePreset.formulaTex;

  return (
    <section id="morse-oscillator" className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <ToolChapterKicker toolId="morse-oscillator" />
          <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Morse Potential &amp; Anharmonic Oscillator
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Compare the idealized harmonic parabola against the exact anharmonic Morse potential{' '}
            <KatexInline tex="V(r) = D_e(1 - e^{-a(r - r_e)})^2" />, inspect asymmetric vibrational
            eigenfunctions, and observe isotopic mass shifts under the Born–Oppenheimer surface.
          </p>
        </div>

        {/* Diatomic Presets Dropdown & Reference D_e Info Box */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <label
              htmlFor="morse-preset-select"
              className="text-xs font-semibold text-slate-700 whitespace-nowrap dark:text-slate-200"
            >
              Diatomic Bond
            </label>
            <select
              id="morse-preset-select"
              value={presetId}
              onChange={(e) => {
                const found = DIATOMIC_PRESETS.find((p) => p.id === e.target.value);
                if (found) selectPreset(found);
              }}
              className="min-w-[220px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              {DIATOMIC_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.name}
                </option>
              ))}
            </select>

            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
              <span className="font-medium text-slate-600 dark:text-slate-400">
                Reference Dissociation Energy (<KatexInline tex="D_e" />):
              </span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                {activePreset.deKjMol.toFixed(1)} <KatexInline tex="\mathrm{kJ\cdot mol^{-1}}" />
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => selectPreset(activePreset)}
            className="inline-flex items-center gap-1.5 self-start lg:self-auto rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Bond
          </button>
        </div>

        {/* Main Split Workbench */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Controls Column */}
          <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-2.5 border-b border-slate-200 pb-3.5 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Active Oscillator</p>
                <p className="mt-0.5 text-lg font-semibold text-slate-900 dark:text-slate-100">
                  <KatexInline tex={activeDisplayTex} /> ·{' '}
                  <span className="font-mono text-sm tabular-nums text-slate-600 dark:text-slate-400">
                    <KatexInline tex={`\\mu = ${physics.muAmu.toFixed(4)}\\;\\mathrm{u}`} />
                  </span>
                </p>
              </div>
              <div>
                <label htmlFor="morse-isotope-select" className="sr-only">
                  Isotopologue selection
                </label>
                <LatexSelect
                  id="morse-isotope-select"
                  ariaLabel="Isotopologue selection"
                  compact
                  value={isotopicSub ? 'heavy' : 'standard'}
                  onChange={(val) => setIsotopicSub(val === 'heavy')}
                  className="w-full"
                  options={[
                    {
                      value: 'standard',
                      label: (
                        <span>
                          Standard Isotope (<KatexInline tex={activePreset.formulaTex} />)
                        </span>
                      ),
                    },
                    {
                      value: 'heavy',
                      label: (
                        <span>
                          Heavy Isotope (<KatexInline tex={activePreset.isoFormulaTex} />)
                        </span>
                      ),
                    },
                  ]}
                />
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-4">
              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="morse-de" className="font-medium text-slate-700 dark:text-slate-300">
                    Dissociation Depth (<KatexInline tex="D_e" />)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {deKjMol.toFixed(1)} <KatexInline tex="\mathrm{kJ\cdot mol^{-1}}" />
                  </span>
                </div>
                <input
                  id="morse-de"
                  type="range"
                  min={120}
                  max={1150}
                  step={5}
                  value={deKjMol}
                  onChange={(e) => setDeKjMol(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="morse-k" className="font-medium text-slate-700 dark:text-slate-300">
                    Bond Force Constant (<KatexInline tex="k" />)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {forceConstNm.toFixed(0)} <KatexInline tex="\mathrm{N\cdot m^{-1}}" />
                  </span>
                </div>
                <input
                  id="morse-k"
                  type="range"
                  min={120}
                  max={2400}
                  step={10}
                  value={forceConstNm}
                  onChange={(e) => setForceConstNm(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="morse-re" className="font-medium text-slate-700 dark:text-slate-300">
                    Equilibrium Length (<KatexInline tex="r_e" />)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {reAng.toFixed(3)} <KatexInline tex="\text{Å}" />
                  </span>
                </div>
                <input
                  id="morse-re"
                  type="range"
                  min={0.65}
                  max={3.0}
                  step={0.01}
                  value={reAng}
                  onChange={(e) => setReAng(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="morse-v" className="font-medium text-slate-700 dark:text-slate-300">
                    Eigenstate Level (<KatexInline tex="v" />)
                  </label>
                  <span className="font-mono font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                    <KatexInline
                      tex={`v = ${physics.clampedV}\\;(${chartData.levelObj.morseCm.toFixed(0)}\\;\\mathrm{cm^{-1}})`}
                    />
                  </span>
                </div>
                <input
                  id="morse-v"
                  type="range"
                  min={0}
                  max={Math.max(0, physics.levels.length - 1)}
                  step={1}
                  value={physics.clampedV}
                  onChange={(e) => setSelectedV(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
                />
              </div>
            </div>

            {/* Display Options */}
            <div className="space-y-3 pt-1">
              <div>
                <label
                  htmlFor="morse-wave-display"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Wavefunction Overlay
                </label>
                <LatexSelect
                  id="morse-wave-display"
                  ariaLabel="Wavefunction Overlay"
                  value={showProbability ? 'prob' : 'psi'}
                  onChange={(val) => setShowProbability(val === 'prob')}
                  className="mt-1.5 w-full"
                  options={[
                    {
                      value: 'psi',
                      label: (
                        <span>
                          Amplitude <KatexInline tex="\psi(r)" />
                        </span>
                      ),
                    },
                    {
                      value: 'prob',
                      label: (
                        <span>
                          Probability Density <KatexInline tex="|\psi(r)|^2" />
                        </span>
                      ),
                    },
                  ]}
                />
              </div>
              <button
                type="button"
                onClick={() => setShowHarmonic((v) => !v)}
                aria-pressed={showHarmonic}
                className={`w-full rounded-md border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showHarmonic
                    ? 'border-amber-600 bg-amber-50 text-amber-900 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-200'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {showHarmonic ? 'Harmonic Overlay On' : 'Show Harmonic Overlay'}
              </button>
            </div>

            {/* IR Fundamental & Overtone Transitions */}
            <div className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Anharmonic IR Transitions (<KatexInline tex="v=0 \to v'" />)
              </p>
              <div className="mt-2.5 space-y-2">
                {physics.irTransitions.map((tr) => (
                  <div key={tr.dv} className="flex items-center gap-2 text-xs">
                    <span className="w-12 font-mono font-medium text-slate-600 tabular-nums shrink-0 dark:text-slate-400">
                      <KatexInline tex={`0 \\to ${tr.dv}`} />
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full bg-blue-700 transition-all dark:bg-blue-500"
                        style={{ width: `${Math.max(4, tr.relIntensity * 100)}%` }}
                      />
                    </div>
                    <span className="w-24 text-right font-mono font-semibold text-slate-900 tabular-nums shrink-0 dark:text-slate-100">
                      {tr.wavenumberCm.toFixed(1)} <KatexInline tex="\mathrm{cm^{-1}}" />
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                <KatexProse text={activePreset.note} />
              </p>
            </div>
          </div>

          {/* Right Viewport Column: Potential Well + Spectroscopic Readout */}
          <div className="flex flex-col gap-5 lg:col-span-8">
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Potential Energy Curve &amp; Bound Eigenstates
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Click any quantized vibrational rung to inspect its analytical eigenfunction
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                    Morse <KatexInline tex="V(r)" />
                  </span>
                  {showHarmonic && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-600 dark:border-amber-400" />
                      Harmonic <KatexInline tex="\dfrac{1}{2}k(r-r_e)^2" />
                    </span>
                  )}
                  <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    <KatexInline tex={`D_e = ${(physics.deCmInv / 1000).toFixed(2)} \\times 10^3\\;\\mathrm{cm^{-1}}`} />
                  </span>
                </div>
              </div>

              <div className="relative pl-7 pb-6">
                <span className="pointer-events-none absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-xs font-medium text-slate-600 whitespace-nowrap ml-3 dark:text-slate-400">
                  Energy (<KatexInline tex="\mathrm{cm^{-1}}" />)
                </span>
                <svg
                  viewBox={`0 0 ${chartData.W} ${chartData.H}`}
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Morse potential energy curve with quantized vibrational levels and eigenfunction overlay"
                >
                  {/* Background Grid */}
                  {[0.25, 0.5, 0.75, 1.0].map((frac) => {
                    const eVal = frac * physics.deCmInv;
                    const yPos = chartData.toY(eVal);
                    return (
                      <g key={frac}>
                        <line
                          x1={chartData.padL}
                          y1={yPos}
                          x2={chartData.W - chartData.padR}
                          y2={yPos}
                          stroke={frac === 1.0 ? 'var(--diagram-faint)' : 'var(--diagram-grid)'}
                          strokeDasharray={frac === 1.0 ? '5 4' : undefined}
                          strokeWidth={1}
                        />
                        <text
                          x={chartData.padL - 8}
                          y={yPos + 4}
                          textAnchor="end"
                          className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400"
                        >
                          {(eVal / 1000).toFixed(1)}k
                        </text>
                      </g>
                    );
                  })}

                  {/* Axes */}
                  <line
                    x1={chartData.padL}
                    y1={chartData.padT}
                    x2={chartData.padL}
                    y2={chartData.H - chartData.padB}
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.2}
                  />
                  <line
                    x1={chartData.padL}
                    y1={chartData.H - chartData.padB}
                    x2={chartData.W - chartData.padR}
                    y2={chartData.H - chartData.padB}
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.2}
                  />

                  {/* Equilibrium bond length vertical marker */}
                  <line
                    x1={chartData.toX(reAng)}
                    y1={chartData.padT}
                    x2={chartData.toX(reAng)}
                    y2={chartData.H - chartData.padB}
                    stroke="var(--diagram-border)"
                    strokeDasharray="3 3"
                    strokeWidth={1}
                  />

                  {/* Harmonic Parabola */}
                  {showHarmonic && (
                    <path
                      d={chartData.harmonicPath}
                      fill="none"
                      stroke="var(--diagram-amber)"
                      strokeWidth={1.6}
                      strokeDasharray="6 4"
                      opacity={0.78}
                    />
                  )}

                  {/* Morse Potential Curve */}
                  <path
                    d={chartData.morsePath}
                    fill="none"
                    stroke="var(--diagram-blue)"
                    strokeWidth={2.4}
                  />

                  {/* Vibrational Energy Levels */}
                  {chartData.levelLines.map((lvl) => {
                    const isSel = lvl.v === physics.clampedV;
                    return (
                      <g
                        key={lvl.v}
                        onClick={() => setSelectedV(lvl.v)}
                        className="cursor-pointer"
                      >
                        <line
                          x1={lvl.x1}
                          y1={lvl.y}
                          x2={lvl.x2}
                          y2={lvl.y}
                          stroke={isSel ? 'var(--diagram-ink)' : 'var(--diagram-muted)'}
                          strokeWidth={isSel ? 2.2 : 1.1}
                          opacity={isSel ? 1 : 0.55}
                        />
                        {isSel && (
                          <text
                            x={lvl.x2 + 6}
                            y={lvl.y + 3.5}
                            className="fill-slate-900 font-mono text-[10px] font-semibold dark:fill-slate-100"
                          >
                            <tspan fontStyle="italic">v</tspan> = {lvl.v}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Harmonic vs Morse Wavefunction Overlay at Selected Level */}
                  {showHarmonic && (
                    <path
                      d={chartData.psiHarmPath}
                      fill="none"
                      stroke="var(--diagram-amber)"
                      strokeWidth={1.5}
                      strokeDasharray="3 3"
                      opacity={0.85}
                    />
                  )}
                  <path
                    d={chartData.psiMorsePath}
                    fill="none"
                    stroke="var(--diagram-blue)"
                    strokeWidth={2.2}
                  />
                </svg>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-7 text-center text-xs font-medium text-slate-600 dark:text-slate-400">
                  Internuclear Separation{' '}
                  <KatexInline tex={`r\\;(\\text{Å}) \\cdot r_e = ${reAng.toFixed(3)}\\;\\text{Å}`} />
                </div>
              </div>
            </div>

            {/* 4-Column Quantitative Readout */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Fundamental (<KatexInline tex="\tilde{\nu}_{0\to 1}" />)
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {physics.fundamentalCmInv.toFixed(1)}
                  <span className="ml-1 font-sans text-xs font-normal text-slate-500 dark:text-slate-400">
                    <KatexInline tex="\mathrm{cm^{-1}}" />
                  </span>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Zero-Point Energy (<KatexInline tex="E_0" />)
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {physics.zpeCmInv.toFixed(1)}
                  <span className="ml-1 font-sans text-xs font-normal text-slate-500 dark:text-slate-400">
                    <KatexInline tex="\mathrm{cm^{-1}}" />
                  </span>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Dissociation (<KatexInline tex="D_0" />)
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {physics.d0KjMol.toFixed(1)}
                  <span className="ml-1 font-sans text-xs font-normal text-slate-500 dark:text-slate-400">
                    <KatexInline tex="\mathrm{kJ\cdot mol^{-1}}" />
                  </span>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Anharmonicity (<KatexInline tex="\chi_e" />)
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                  {(physics.chiE * 100).toFixed(3)}%
                  <span className="ml-1.5 text-xs font-normal text-slate-500 dark:text-slate-400">
                    ({physics.vMaxBound} states)
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
