import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { KatexInline, KatexProse } from './KatexInline';
import { LatexSelect, type LatexSelectOption } from './LatexSelect';
import {
  DewarChattViewer3D,
  type DcdComplexPresetId,
  type DcdOrbitalView,
  type DcdSubstituentId,
} from './DewarChattViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

interface ComplexPresetMeta {
  id: DcdComplexPresetId;
  name: string;
  formulaTex: string;
  metalConfigTex: string;
  defaultSub: DcdSubstituentId;
  metalColorHex: string;
  baseSigma: number;
  baseBackbond: number;
  dPiLevel: number; // normalized energy coordinate (-1 low, +1 high)
  summary: string;
}

interface SubstituentMeta {
  id: DcdSubstituentId;
  name: string;
  formulaTex: string;
  colorHex: string;
  piOffset: number; // positive raises alkene pi/pi*
  piStarDrop: number; // positive lowers alkene pi* (promotes backbonding)
  sigmaBoost: number;
  summary: string;
}

const COMPLEX_PRESETS: ComplexPresetMeta[] = [
  {
    id: 'zeise',
    name: "Zeise's Salt",
    formulaTex: '\\mathrm{K[PtCl_3(\\eta^2\\text{-}C_2H_4)]}',
    metalConfigTex: '\\mathrm{Pt(II)},\\;d^8',
    defaultSub: 'h',
    metalColorHex: '#94a3b8',
    baseSigma: 0.68,
    baseBackbond: 0.34,
    dPiLevel: -0.22,
    summary:
      'Classic square-planar $\\mathrm{Pt(II)}$ olefin complex where forward $\\pi \\to d_\\sigma$ donation dominates and modest $d_\\pi \\to \\pi^*$ backbonding stretches $\\mathrm{C=C}$ from $1.337\\;\\text{\\AA}$ to $1.375\\;\\text{\\AA}$.',
  },
  {
    id: 'pt-tcne',
    name: 'Platinum(0) Tetracyanoethylene',
    formulaTex: '\\mathrm{[Pt(PPh_3)_2(\\eta^2\\text{-}TCNE)]}',
    metalConfigTex: '\\mathrm{Pt(0)},\\;d^{10}',
    defaultSub: 'cn',
    metalColorHex: '#cbd5e1',
    baseSigma: 0.44,
    baseBackbond: 0.88,
    dPiLevel: 0.46,
    summary:
      'Electron-rich $\\mathrm{Pt(0)}$ paired with four strongly $\\pi$-acidic $-\\mathrm{CN}$ groups drives near-complete $\\mathrm{C=C}$ cleavage toward a metallocyclopropane ring.',
  },
  {
    id: 'vaska-c2f4',
    name: "Vaska's Fluoroalkene Adduct",
    formulaTex: '\\mathrm{[IrCl(CO)(PPh_3)_2(\\eta^2\\text{-}C_2F_4)]}',
    metalConfigTex: '\\mathrm{Ir(I)},\\;d^8',
    defaultSub: 'f',
    metalColorHex: '#60a5fa',
    baseSigma: 0.52,
    baseBackbond: 0.78,
    dPiLevel: 0.32,
    summary:
      'Inductive withdrawal by four $-\\mathrm{F}$ atoms drops the alkene $\\pi^*$ LUMO close to the $\\mathrm{Ir(I)}$ $d_\\pi$ manifold, strongly pyramidalizing the carbons.',
  },
  {
    id: 'ni-ethylene',
    name: 'Nickel(0) Bis(phosphine) Ethylene',
    formulaTex: '\\mathrm{[Ni(PR_3)_2(\\eta^2\\text{-}C_2H_4)]}',
    metalConfigTex: '\\mathrm{Ni(0)},\\;d^{10}',
    defaultSub: 'h',
    metalColorHex: '#34d399',
    baseSigma: 0.58,
    baseBackbond: 0.71,
    dPiLevel: 0.42,
    summary:
      'Zero-valent $\\mathrm{Ni(0)}$ phosphine donors elevate $d_\\pi$ orbital energy, yielding strong synergistic backbonding even with unsubstituted ethylene.',
  },
  {
    id: 'cu-ethylene',
    name: 'Copper(I) Bipyridine Ethylene',
    formulaTex: '\\mathrm{[Cu(bpy)(\\eta^2\\text{-}C_2H_4)]^+}',
    metalConfigTex: '\\mathrm{Cu(I)},\\;d^{10}',
    defaultSub: 'h',
    metalColorHex: '#f59e0b',
    baseSigma: 0.62,
    baseBackbond: 0.24,
    dPiLevel: -0.36,
    summary:
      'Positive charge contracts $\\mathrm{Cu(I)}$ $3d$ orbitals and lowers $d_\\pi$ energy, leaving $\\mathrm{C_2H_4}$ nearly planar with high $\\nu_{\\mathrm{C=C}}$.',
  },
];

const SUBSTITUENTS: SubstituentMeta[] = [
  {
    id: 'me',
    name: 'Methyl',
    formulaTex: '-\\mathrm{CH_3}',
    colorHex: '#475569',
    piOffset: 0.14,
    piStarDrop: -0.1,
    sigmaBoost: 0.08,
    summary:
      'Alkyl $+I$ donation raises both alkene $\\pi$ and $\\pi^*$ energies, strengthening $\\sigma$ donation while reducing $d_\\pi \\to \\pi^*$ backbonding.',
  },
  {
    id: 'h',
    name: 'Hydride (Ethylene)',
    formulaTex: '-\\mathrm{H}',
    colorHex: '#e2e8f0',
    piOffset: 0,
    piStarDrop: 0,
    sigmaBoost: 0,
    summary:
      'Reference unsubstituted $\\mathrm{C_2H_4}$ baseline ($r_{\\mathrm{C=C}}^{\\text{free}} = 1.337\\;\\text{\\AA}$, $\\nu_{\\mathrm{C=C}}^{\\text{free}} = 1623\\;\\mathrm{cm^{-1}}$).',
  },
  {
    id: 'f',
    name: 'Fluoro',
    formulaTex: '-\\mathrm{F}',
    colorHex: '#84cc16',
    piOffset: -0.14,
    piStarDrop: 0.22,
    sigmaBoost: -0.06,
    summary:
      'Strong $-I$ electronegativity lowers $\\pi^*$ energy, narrowing the $d_\\pi\\text{–}\\pi^*$ gap and reinforcing metallocyclopropane bend-back.',
  },
  {
    id: 'cn',
    name: 'Cyano (TCNE)',
    formulaTex: '-\\mathrm{CN}',
    colorHex: '#38bdf8',
    piOffset: -0.26,
    piStarDrop: 0.36,
    sigmaBoost: -0.14,
    summary:
      'Conjugated $\\pi$-acceptor nitrile substituents dramatically stabilize $\\pi^*$, turning the alkene into a potent $\\pi$-acid.',
  },
];

const ORBITAL_VIEW_OPTIONS: Array<{ id: DcdOrbitalView; labelTex: string }> = [
  { id: 'both', labelTex: '\\text{Both Channels } (\\sigma + \\pi^*)' },
  { id: 'sigma', labelTex: '\\pi \\to d_\\sigma \\text{ Donation}' },
  { id: 'pi-back', labelTex: 'd_\\pi \\to \\pi^* \\text{ Backbonding}' },
  { id: 'geometry', labelTex: '\\text{Geometry Only}' },
];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function DewarChattSection() {
  const [presetId, setPresetId] = useState<DcdComplexPresetId>('zeise');
  const [substituentId, setSubstituentId] = useState<DcdSubstituentId>('h');
  const [metalDonorShift, setMetalDonorShift] = useState<number>(0);
  const [sigmaShift, setSigmaShift] = useState<number>(0);
  const [orbitalView, setOrbitalView] = useState<DcdOrbitalView>('both');
  const [showFlowArrows, setShowFlowArrows] = useState<boolean>(true);

  const preset = useMemo(
    () => COMPLEX_PRESETS.find((p) => p.id === presetId) ?? COMPLEX_PRESETS[0],
    [presetId]
  );

  const substituent = useMemo(
    () => SUBSTITUENTS.find((s) => s.id === substituentId) ?? SUBSTITUENTS[1],
    [substituentId]
  );

  const handleSelectPreset = (nextId: DcdComplexPresetId) => {
    const found = COMPLEX_PRESETS.find((p) => p.id === nextId) ?? COMPLEX_PRESETS[0];
    setPresetId(nextId);
    setSubstituentId(found.defaultSub);
    setMetalDonorShift(0);
    setSigmaShift(0);
  };

  const handleReset = () => {
    setPresetId('zeise');
    setSubstituentId('h');
    setMetalDonorShift(0);
    setSigmaShift(0);
    setOrbitalView('both');
    setShowFlowArrows(true);
  };

  // Synergistic Dewar-Chatt-Duncanson coupling:
  // Increasing sigma donation slightly raises metal electron density (assists backbonding);
  // increasing metal d_pi donor strength / lower pi* enhances backbonding and lengthens C=C.
  const metrics = useMemo(() => {
    const rawSigma = preset.baseSigma + substituent.sigmaBoost + sigmaShift;
    const sigmaWeight = clamp(rawSigma, 0.18, 0.96);

    const synergyFromSigma = (sigmaWeight - preset.baseSigma) * 0.22;
    const rawBackbond =
      preset.baseBackbond +
      (substituent.piStarDrop - SUBSTITUENTS.find((s) => s.id === preset.defaultSub)!.piStarDrop) *
        0.55 +
      metalDonorShift * 0.9 +
      synergyFromSigma;

    const backbondWeight = clamp(rawBackbond, 0.14, 0.96);

    // Structural & spectroscopic observables
    const ccLengthAng = 1.337 + 0.198 * Math.pow(backbondWeight, 1.08);
    const bendBackDeg = 2.5 + 36.5 * Math.pow(backbondWeight, 1.06);
    const nuCC = Math.round(1623 - 265 * backbondWeight);
    const formalBondOrder = clamp(2.0 - 0.96 * backbondWeight, 1.02, 1.92);

    let regimeTitle = 'Dewar–Chatt $\\pi$-Complex Limit';
    let regimeSummary =
      'Weak-to-moderate $d_\\pi \\to \\pi^*$ backbonding preserves $\\mathrm{sp^2}$ planarity and a shortened $\\mathrm{C=C}$ bond.';
    if (backbondWeight >= 0.68) {
      regimeTitle = 'Metallocyclopropane Limit';
      regimeSummary =
        'Extensive $d_\\pi \\to \\pi^*$ population approaches formal $\\mathrm{M(II)}$ oxidative addition with tetrahedral $\\mathrm{sp^3}$-like carbons.';
    } else if (backbondWeight >= 0.42) {
      regimeTitle = 'Synergistic Intermediate Regime';
      regimeSummary =
        'Balanced $\\pi \\to d_\\sigma$ donation and $d_\\pi \\to \\pi^*$ backbonding noticeably elongate the olefin bond and tilt substituents away from the metal.';
    }

    return {
      sigmaWeight,
      backbondWeight,
      ccLengthAng,
      bendBackDeg,
      nuCC,
      formalBondOrder,
      regimeTitle,
      regimeSummary,
    };
  }, [preset, substituent, metalDonorShift, sigmaShift]);

  // Compute SVG MO Energy Correlation coordinates (Y runs top=high energy, bottom=low energy)
  // Modeled cleanly after HsabInteractionDiagram proportions with zero label overlap.
  const moDiagram = useMemo(() => {
    const svgW = 560;
    const svgH = 296;

    // Metal orbitals (left column: x = 76..144)
    const dSigY = clamp(72 - sigmaShift * 36, 46, 102);
    const dPiY = clamp(188 - (preset.dPiLevel + metalDonorShift) * 44, 146, 224);

    // Alkene orbitals (right column: x = 416..484)
    const piStarY = clamp(94 + substituent.piStarDrop * 64 - substituent.piOffset * 22, 54, 144);
    const piY = clamp(232 - substituent.piOffset * 36, 200, 256);

    // Hybridized complex MOs (center column: x = 240..320)
    const sigmaStabilization = 12 + metrics.sigmaWeight * 22;
    const piStabilization = 12 + metrics.backbondWeight * 26;

    const sigmaAntiY = clamp(dSigY - 16 - metrics.sigmaWeight * 14, 24, 58);
    const piBackAntiY = clamp(Math.min(piStarY, dPiY) - 10 - metrics.backbondWeight * 16, 78, 124);
    const piBackBondY = clamp(Math.max(dPiY, piStarY) + piStabilization * 0.65, 166, 214);
    const sigmaBondY = clamp(Math.max(piY, piBackBondY + 34) + sigmaStabilization * 0.45, 238, 272);

    // Approximate eV gaps for display
    const deltaESigEv = Math.max(1.8, (piY - dSigY) * 0.048);
    const deltaEPiEv = Math.max(0.9, (dPiY - piStarY) * 0.045);

    return {
      svgW,
      svgH,
      dSigY,
      dPiY,
      piStarY,
      piY,
      sigmaBondY,
      sigmaAntiY,
      piBackBondY,
      piBackAntiY,
      deltaESigEv,
      deltaEPiEv,
    };
  }, [preset, substituent, metalDonorShift, sigmaShift, metrics]);

  const presetSelectOptions: Array<LatexSelectOption<DcdComplexPresetId>> = useMemo(
    () =>
      COMPLEX_PRESETS.map((p) => ({
        value: p.id,
        label: (
          <span className="flex items-center gap-2">
            <span>{p.name}</span>
            <span className="text-slate-400 dark:text-slate-500">·</span>
            <KatexInline tex={p.formulaTex} />
          </span>
        ),
      })),
    []
  );

  const substituentSelectOptions: Array<LatexSelectOption<DcdSubstituentId>> = useMemo(
    () =>
      SUBSTITUENTS.map((s) => ({
        value: s.id,
        label: (
          <span className="flex items-center gap-2">
            <KatexInline tex={s.formulaTex} />
            <span className="text-slate-500 dark:text-slate-400">({s.name})</span>
          </span>
        ),
      })),
    []
  );

  return (
    <section
      id="dewar-chatt-duncanson"
      className="border-b border-slate-200 bg-white py-14 sm:py-16 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <ToolChapterKicker toolId="dewar-chatt-duncanson" />
          <h2 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            <KatexProse text="Dewar–Chatt–Duncanson ($\eta^2$-Alkene) Model" />
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            <KatexProse text="Inspect synergistic $\pi \to d_\sigma$ forward donation and $d_\pi \to \pi^*$ backbonding in 3D, linking frontier orbital energy gaps directly to $\mathrm{C=C}$ bond elongation, substituent pyramidalization $\alpha$, and $\nu_{\mathrm{C=C}}$ stretching shifts." />
          </p>
        </div>

        {/* Main 12-col Workbench */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-5 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <label
                  htmlFor="dcd-complex-preset"
                  className="block text-xs font-semibold text-slate-600 mb-1.5 dark:text-slate-400"
                >
                  Organometallic Complex Preset
                </label>
                <LatexSelect
                  id="dcd-complex-preset"
                  ariaLabel="Organometallic complex preset"
                  value={presetId}
                  onChange={handleSelectPreset}
                  options={presetSelectOptions}
                />
                <div className="mt-2.5 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                  <span>
                    Metal Center: <KatexInline tex={preset.metalConfigTex} className="font-semibold text-slate-800 dark:text-slate-200" />
                  </span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 font-medium text-blue-700 hover:text-blue-800 cursor-pointer dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Reset
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="dcd-substituent"
                  className="block text-xs font-semibold text-slate-600 mb-1.5 dark:text-slate-400"
                >
                  <KatexProse text="Alkene Substituents $X$ ($\mathrm{C_2X_4}$)" />
                </label>
                <LatexSelect
                  id="dcd-substituent"
                  ariaLabel="Alkene substituents"
                  value={substituentId}
                  onChange={setSubstituentId}
                  options={substituentSelectOptions}
                />
              </div>

              {/* Electronic Sliders */}
              <div className="space-y-4 border-t border-slate-200 pt-4 dark:border-slate-800">
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                    <label htmlFor="dcd-metal-dpi">
                      <KatexProse text="Metal $d_\pi$ Donor Strength / Ancillary Ligand Basicity" />
                    </label>
                    <span className="font-mono font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                      {metalDonorShift >= 0 ? '+' : ''}
                      {(metalDonorShift * 100).toFixed(0)}%
                    </span>
                  </div>
                  <input
                    id="dcd-metal-dpi"
                    type="range"
                    min={-0.25}
                    max={0.25}
                    step={0.01}
                    value={metalDonorShift}
                    onChange={(e) => setMetalDonorShift(parseFloat(e.target.value))}
                    className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span><KatexProse text="$\pi$-Acceptor / Cationic" /></span>
                    <span><KatexProse text="Electron-Rich $\mathrm{PR_3}$" /></span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                    <label htmlFor="dcd-sigma-shift">
                      <KatexProse text="$\pi \to d_\sigma$ Acceptance Strength" />
                    </label>
                    <span className="font-mono font-semibold text-sky-700 tabular-nums dark:text-sky-400">
                      {(metrics.sigmaWeight * 100).toFixed(0)}%
                    </span>
                  </div>
                  <input
                    id="dcd-sigma-shift"
                    type="range"
                    min={-0.22}
                    max={0.22}
                    step={0.01}
                    value={sigmaShift}
                    onChange={(e) => setSigmaShift(parseFloat(e.target.value))}
                    className="mt-1.5 w-full accent-sky-600 cursor-pointer dark:accent-sky-500"
                  />
                </div>
              </div>

              {/* Orbital Channel Filter & Flow Toggle */}
              <div className="space-y-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  3D Orbital Symmetry Channel
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {ORBITAL_VIEW_OPTIONS.map((opt) => {
                    const active = orbitalView === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setOrbitalView(opt.id)}
                        className={`rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-slate-600'
                        }`}
                      >
                        <KatexInline tex={opt.labelTex} />
                      </button>
                    );
                  })}
                </div>

                <label className="mt-2 flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={showFlowArrows}
                    onChange={(e) => setShowFlowArrows(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-slate-300 text-blue-700 focus:ring-blue-600 cursor-pointer dark:border-slate-600"
                  />
                  <span>Animate synergistic electron-density pulses</span>
                </label>
              </div>
            </div>

            {/* Structural & IR Observables */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Bonding Regime</p>
                  <h3 className="mt-0.5 font-serif text-lg font-semibold text-slate-900 dark:text-slate-100">
                    <KatexProse text={metrics.regimeTitle} />
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums shrink-0 dark:text-blue-400">
                  <KatexInline tex={`b_{\\pi^*} = ${(metrics.backbondWeight * 100).toFixed(0)}\\%`} />
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <KatexInline tex="r_{\mathrm{C=C}}" />
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {metrics.ccLengthAng.toFixed(3)} <KatexInline tex="\text{\AA}" />
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Bend-Back <KatexInline tex="\alpha" />
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {metrics.bendBackDeg.toFixed(1)}
                    <KatexInline tex="^\circ" />
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <KatexInline tex="\nu_{\mathrm{C=C}}" />
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {metrics.nuCC} <KatexInline tex="\mathrm{cm^{-1}}" />
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Bond Order</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {metrics.formalBondOrder.toFixed(2)}
                  </p>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                <KatexProse text={metrics.regimeSummary} />
              </p>
              <div className="border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600 space-y-1.5 dark:border-slate-800 dark:text-slate-400">
                <p>
                  <KatexProse text={preset.summary} />
                </p>
                <p>
                  <KatexProse text={substituent.summary} />
                </p>
              </div>
            </div>
          </div>

          {/* Right 3D Orbital Workbench + 2D MO Correlation Diagram */}
          <div className="space-y-6 lg:col-span-7">
            <Viewer3DErrorBoundary viewerName="3D Dewar-Chatt-Duncanson viewer" resetKey={`${presetId}-${substituentId}`}>
              <DewarChattViewer3D
                presetId={presetId}
                metalColorHex={preset.metalColorHex}
                substituentId={substituentId}
                substituentColorHex={substituent.colorHex}
                ccLengthAng={metrics.ccLengthAng}
                bendBackDeg={metrics.bendBackDeg}
                sigmaWeight={metrics.sigmaWeight}
                backbondWeight={metrics.backbondWeight}
                orbitalView={orbitalView}
                showFlowArrows={showFlowArrows}
              />
            </Viewer3DErrorBoundary>

            {/* Synchronized 2D Frontier MO & Synergistic Perturbation Diagram (HSAB-style) */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Frontier Orbital &amp; Synergistic Perturbation Diagram
                </p>
                <p className="text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  <KatexInline
                    tex={`\\Delta E_{\\sigma} \\approx ${moDiagram.deltaESigEv.toFixed(1)}\\;\\mathrm{eV} \\cdot \\Delta E_{\\pi^*} \\approx ${moDiagram.deltaEPiEv.toFixed(1)}\\;\\mathrm{eV}`}
                  />
                </p>
              </div>

              {/* 3-Column KaTeX Headers matching HSAB MO layout */}
              <div className="mb-1 grid grid-cols-3 pl-6 text-center text-xs font-semibold text-slate-700 dark:text-slate-300">
                <div>
                  Metal (<KatexInline tex={preset.metalConfigTex} />)
                </div>
                <div className="text-slate-900 dark:text-slate-100">Complex MOs</div>
                <div>
                  Alkene (<KatexInline tex="\mathrm{C_2X_4}" />)
                </div>
              </div>

              <div className="relative pl-6">
                <span className="pointer-events-none absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-[11px] font-medium text-slate-500 whitespace-nowrap ml-2.5 dark:text-slate-400">
                  Orbital Energy (<KatexInline tex="E" />)
                </span>

                <svg
                  viewBox={`0 0 ${moDiagram.svgW} ${moDiagram.svgH}`}
                  className="w-full overflow-visible"
                  role="img"
                  aria-label="Dewar Chatt Duncanson frontier molecular orbital interaction diagram"
                >
                  {/* Energy Axis */}
                  <line x1="20" y1="274" x2="20" y2="18" stroke="var(--diagram-border)" strokeWidth="1.5" />
                  <polygon points="20,12 16,20 24,20" fill="var(--diagram-faint)" />

                  {/* Sigma Donation Correlation Lines (Alkene pi -> d_sigma) */}
                  <line
                    x1="144"
                    y1={moDiagram.dSigY}
                    x2="240"
                    y2={moDiagram.sigmaAntiY}
                    stroke="var(--diagram-faint)"
                    strokeWidth="1.15"
                    strokeDasharray="3 4"
                  />
                  <line
                    x1="144"
                    y1={moDiagram.dSigY}
                    x2="240"
                    y2={moDiagram.sigmaBondY}
                    stroke="var(--diagram-blue)"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                    opacity="0.75"
                  />
                  <line
                    x1="416"
                    y1={moDiagram.piY}
                    x2="320"
                    y2={moDiagram.sigmaBondY}
                    stroke="var(--diagram-blue)"
                    strokeWidth="1.35"
                    strokeDasharray="4 4"
                    opacity="0.85"
                  />
                  <line
                    x1="416"
                    y1={moDiagram.piY}
                    x2="320"
                    y2={moDiagram.sigmaAntiY}
                    stroke="var(--diagram-border)"
                    strokeWidth="1.1"
                    strokeDasharray="3 4"
                  />

                  {/* Pi-Backbonding Correlation Lines (Metal d_pi -> Alkene pi*) */}
                  <line
                    x1="144"
                    y1={moDiagram.dPiY}
                    x2="240"
                    y2={moDiagram.piBackBondY}
                    stroke="var(--diagram-emerald)"
                    strokeWidth="1.45"
                    strokeDasharray="4 4"
                    opacity="0.9"
                  />
                  <line
                    x1="144"
                    y1={moDiagram.dPiY}
                    x2="240"
                    y2={moDiagram.piBackAntiY}
                    stroke="var(--diagram-faint)"
                    strokeWidth="1.1"
                    strokeDasharray="3 4"
                  />
                  <line
                    x1="416"
                    y1={moDiagram.piStarY}
                    x2="320"
                    y2={moDiagram.piBackBondY}
                    stroke="var(--diagram-emerald)"
                    strokeWidth="1.45"
                    strokeDasharray="4 4"
                    opacity="0.9"
                  />
                  <line
                    x1="416"
                    y1={moDiagram.piStarY}
                    x2="320"
                    y2={moDiagram.piBackAntiY}
                    stroke="var(--diagram-faint)"
                    strokeWidth="1.15"
                    strokeDasharray="3 4"
                  />

                  {/* Horizontal reference dashes to ΔE_σ (x = 186) & ΔE_π* (x = 374) gauges */}
                  <line
                    x1="144"
                    y1={moDiagram.dSigY}
                    x2="194"
                    y2={moDiagram.dSigY}
                    stroke="var(--diagram-ink-soft)"
                    strokeWidth="1.15"
                    strokeDasharray="3 3"
                    opacity="0.65"
                  />
                  <line
                    x1="178"
                    y1={moDiagram.piY}
                    x2="416"
                    y2={moDiagram.piY}
                    stroke="var(--diagram-ink-soft)"
                    strokeWidth="1.15"
                    strokeDasharray="3 3"
                    opacity="0.45"
                  />
                  <line
                    x1="144"
                    y1={moDiagram.dPiY}
                    x2="382"
                    y2={moDiagram.dPiY}
                    stroke="var(--diagram-ink-soft)"
                    strokeWidth="1.15"
                    strokeDasharray="3 3"
                    opacity="0.45"
                  />
                  <line
                    x1="366"
                    y1={moDiagram.piStarY}
                    x2="416"
                    y2={moDiagram.piStarY}
                    stroke="var(--diagram-ink-soft)"
                    strokeWidth="1.15"
                    strokeDasharray="3 3"
                    opacity="0.65"
                  />

                  {/* ΔE_σ Vertical Double-Headed Arrow (x = 186) */}
                  <line
                    x1="186"
                    y1={moDiagram.dSigY + 1.5}
                    x2="186"
                    y2={moDiagram.piY - 1.5}
                    stroke="var(--diagram-blue)"
                    strokeWidth="1.45"
                  />
                  <polyline
                    points={`182.5,${moDiagram.dSigY + 6.5} 186,${moDiagram.dSigY + 1.5} 189.5,${moDiagram.dSigY + 6.5}`}
                    fill="none"
                    stroke="var(--diagram-blue)"
                    strokeWidth="1.45"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points={`182.5,${moDiagram.piY - 6.5} 186,${moDiagram.piY - 1.5} 189.5,${moDiagram.piY - 6.5}`}
                    fill="none"
                    stroke="var(--diagram-blue)"
                    strokeWidth="1.45"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* ΔE_π* Vertical Double-Headed Arrow (x = 374) */}
                  <line
                    x1="374"
                    y1={moDiagram.piStarY + 1.5}
                    x2="374"
                    y2={moDiagram.dPiY - 1.5}
                    stroke="var(--diagram-emerald)"
                    strokeWidth="1.45"
                  />
                  <polyline
                    points={`370.5,${moDiagram.piStarY + 6.5} 374,${moDiagram.piStarY + 1.5} 377.5,${moDiagram.piStarY + 6.5}`}
                    fill="none"
                    stroke="var(--diagram-emerald)"
                    strokeWidth="1.45"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points={`370.5,${moDiagram.dPiY - 6.5} 374,${moDiagram.dPiY - 1.5} 377.5,${moDiagram.dPiY - 6.5}`}
                    fill="none"
                    stroke="var(--diagram-emerald)"
                    strokeWidth="1.45"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* METAL LEVELS */}
                  {/* d_sigma (vacant dashed) */}
                  <line
                    x1="76"
                    y1={moDiagram.dSigY}
                    x2="144"
                    y2={moDiagram.dSigY}
                    stroke="var(--diagram-blue)"
                    strokeWidth="2.8"
                    strokeDasharray="7 4"
                    strokeLinecap="round"
                  />

                  {/* d_pi (filled solid + barbed spin arrows) */}
                  <line
                    x1="76"
                    y1={moDiagram.dPiY}
                    x2="144"
                    y2={moDiagram.dPiY}
                    stroke="var(--diagram-emerald)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <line x1="104" y1={moDiagram.dPiY + 8} x2="104" y2={moDiagram.dPiY - 9} stroke="var(--diagram-ink)" strokeWidth="1.6" />
                  <polyline points="101,-4 104,-9 107,-4" transform={`translate(0 ${moDiagram.dPiY})`} fill="none" stroke="var(--diagram-ink)" strokeWidth="1.4" />
                  <line x1="116" y1={moDiagram.dPiY - 8} x2="116" y2={moDiagram.dPiY + 9} stroke="var(--diagram-ink)" strokeWidth="1.6" />
                  <polyline points="113,4 116,9 119,4" transform={`translate(0 ${moDiagram.dPiY})`} fill="none" stroke="var(--diagram-ink)" strokeWidth="1.4" />

                  {/* ALKENE LEVELS */}
                  {/* pi* LUMO (vacant dashed) */}
                  <line
                    x1="416"
                    y1={moDiagram.piStarY}
                    x2="484"
                    y2={moDiagram.piStarY}
                    stroke="var(--diagram-emerald)"
                    strokeWidth="2.8"
                    strokeDasharray="7 4"
                    strokeLinecap="round"
                  />

                  {/* pi HOMO (filled solid + barbed spin arrows) */}
                  <line
                    x1="416"
                    y1={moDiagram.piY}
                    x2="484"
                    y2={moDiagram.piY}
                    stroke="var(--diagram-blue)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <line x1="444" y1={moDiagram.piY + 8} x2="444" y2={moDiagram.piY - 9} stroke="var(--diagram-ink)" strokeWidth="1.6" />
                  <polyline points="441,-4 444,-9 447,-4" transform={`translate(0 ${moDiagram.piY})`} fill="none" stroke="var(--diagram-ink)" strokeWidth="1.4" />
                  <line x1="456" y1={moDiagram.piY - 8} x2="456" y2={moDiagram.piY + 9} stroke="var(--diagram-ink)" strokeWidth="1.6" />
                  <polyline points="453,4 456,9 459,4" transform={`translate(0 ${moDiagram.piY})`} fill="none" stroke="var(--diagram-ink)" strokeWidth="1.4" />

                  {/* COMPLEX HYBRID LEVELS */}
                  {/* sigma* (vacant) */}
                  <line
                    x1="240"
                    y1={moDiagram.sigmaAntiY}
                    x2="320"
                    y2={moDiagram.sigmaAntiY}
                    stroke="var(--diagram-faint)"
                    strokeWidth="2.2"
                    strokeDasharray="6 4"
                  />

                  {/* pi* - d_pi LUMO (vacant) */}
                  <line
                    x1="240"
                    y1={moDiagram.piBackAntiY}
                    x2="320"
                    y2={moDiagram.piBackAntiY}
                    stroke="var(--diagram-faint)"
                    strokeWidth="2.2"
                    strokeDasharray="6 4"
                  />

                  {/* d_pi + pi* Backbond HOMO */}
                  <line
                    x1="240"
                    y1={moDiagram.piBackBondY}
                    x2="320"
                    y2={moDiagram.piBackBondY}
                    stroke="var(--diagram-emerald)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <line x1="274" y1={moDiagram.piBackBondY + 8} x2="274" y2={moDiagram.piBackBondY - 9} stroke="var(--diagram-emerald)" strokeWidth="1.7" />
                  <polyline points="271,-4 274,-9 277,-4" transform={`translate(0 ${moDiagram.piBackBondY})`} fill="none" stroke="var(--diagram-emerald)" strokeWidth="1.5" />
                  <line x1="286" y1={moDiagram.piBackBondY - 8} x2="286" y2={moDiagram.piBackBondY + 9} stroke="var(--diagram-emerald)" strokeWidth="1.7" />
                  <polyline points="283,4 286,9 289,4" transform={`translate(0 ${moDiagram.piBackBondY})`} fill="none" stroke="var(--diagram-emerald)" strokeWidth="1.5" />

                  {/* sigma Donation Bonding MO */}
                  <line
                    x1="240"
                    y1={moDiagram.sigmaBondY}
                    x2="320"
                    y2={moDiagram.sigmaBondY}
                    stroke="var(--diagram-ink)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <line x1="274" y1={moDiagram.sigmaBondY + 8} x2="274" y2={moDiagram.sigmaBondY - 9} stroke="var(--diagram-blue)" strokeWidth="1.7" />
                  <polyline points="271,-4 274,-9 277,-4" transform={`translate(0 ${moDiagram.sigmaBondY})`} fill="none" stroke="var(--diagram-blue)" strokeWidth="1.5" />
                  <line x1="286" y1={moDiagram.sigmaBondY - 8} x2="286" y2={moDiagram.sigmaBondY + 9} stroke="var(--diagram-blue)" strokeWidth="1.7" />
                  <polyline points="283,4 286,9 289,4" transform={`translate(0 ${moDiagram.sigmaBondY})`} fill="none" stroke="var(--diagram-blue)" strokeWidth="1.5" />
                </svg>

                {/* Crisp KaTeX Overlays matching HsabInteractionDiagram */}
                <div
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-full text-[11px] font-semibold text-sky-800 whitespace-nowrap dark:text-sky-300"
                  style={{ left: `${(110 / moDiagram.svgW) * 100}%`, top: `${((moDiagram.dSigY - 5) / moDiagram.svgH) * 100}%` }}
                >
                  <KatexInline tex="d_\sigma" /> (vacant)
                </div>
                <div
                  className="pointer-events-none absolute -translate-x-1/2 text-[11px] font-semibold text-teal-800 whitespace-nowrap dark:text-teal-300"
                  style={{ left: `${(110 / moDiagram.svgW) * 100}%`, top: `${((moDiagram.dPiY + 12) / moDiagram.svgH) * 100}%` }}
                >
                  <KatexInline tex="d_\pi" /> (filled)
                </div>

                <div
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-full text-[11px] font-semibold text-teal-800 whitespace-nowrap dark:text-teal-300"
                  style={{ left: `${(450 / moDiagram.svgW) * 100}%`, top: `${((moDiagram.piStarY - 5) / moDiagram.svgH) * 100}%` }}
                >
                  <KatexInline tex="\pi^*" /> (LUMO)
                </div>
                <div
                  className="pointer-events-none absolute -translate-x-1/2 text-[11px] font-semibold text-sky-800 whitespace-nowrap dark:text-sky-300"
                  style={{ left: `${(450 / moDiagram.svgW) * 100}%`, top: `${((moDiagram.piY + 12) / moDiagram.svgH) * 100}%` }}
                >
                  <KatexInline tex="\pi" /> (HOMO)
                </div>

                <div
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-full text-[10.5px] font-medium text-slate-600 whitespace-nowrap dark:text-slate-400"
                  style={{ left: `${(280 / moDiagram.svgW) * 100}%`, top: `${((moDiagram.sigmaAntiY - 4) / moDiagram.svgH) * 100}%` }}
                >
                  <KatexInline tex="\sigma^*\,(d_\sigma - \pi)" />
                </div>
                <div
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-full text-[10.5px] font-medium text-slate-600 whitespace-nowrap dark:text-slate-400"
                  style={{ left: `${(280 / moDiagram.svgW) * 100}%`, top: `${((moDiagram.piBackAntiY - 4) / moDiagram.svgH) * 100}%` }}
                >
                  <KatexInline tex="\pi^* - d_\pi" /> (LUMO)
                </div>
                <div
                  className="pointer-events-none absolute -translate-x-1/2 text-[10.5px] font-semibold text-teal-900 whitespace-nowrap dark:text-teal-300"
                  style={{ left: `${(280 / moDiagram.svgW) * 100}%`, top: `${((moDiagram.piBackBondY + 10) / moDiagram.svgH) * 100}%` }}
                >
                  <KatexInline tex="d_\pi + \pi^*" /> (HOMO)
                </div>
                <div
                  className="pointer-events-none absolute -translate-x-1/2 text-[10.5px] font-semibold text-slate-900 whitespace-nowrap dark:text-slate-100"
                  style={{ left: `${(280 / moDiagram.svgW) * 100}%`, top: `${((moDiagram.sigmaBondY + 10) / moDiagram.svgH) * 100}%` }}
                >
                  <KatexInline tex="\sigma\,(\pi + d_\sigma)" />
                </div>

                {/* ΔE_σ and ΔE_π* Vertical Gauge Badges */}
                <div
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded border border-sky-200 bg-white px-1.5 py-0.5 text-[10.5px] font-semibold text-sky-800 whitespace-nowrap dark:border-sky-800 dark:bg-slate-900 dark:text-sky-300"
                  style={{
                    left: `${(186 / moDiagram.svgW) * 100}%`,
                    top: `${(((moDiagram.dSigY + moDiagram.piY) * 0.5) / moDiagram.svgH) * 100}%`,
                  }}
                >
                  <KatexInline tex="\Delta E_\sigma" />
                </div>
                <div
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded border border-teal-200 bg-white px-1.5 py-0.5 text-[10.5px] font-semibold text-teal-800 whitespace-nowrap dark:border-teal-800 dark:bg-slate-900 dark:text-teal-300"
                  style={{
                    left: `${(374 / moDiagram.svgW) * 100}%`,
                    top: `${(((moDiagram.piStarY + moDiagram.dPiY) * 0.5) / moDiagram.svgH) * 100}%`,
                  }}
                >
                  <KatexInline tex="\Delta E_{\pi^*}" />
                </div>
              </div>

              {/* Bottom Note */}
              <p className="mt-2 text-center text-[11px] text-slate-600 dark:text-slate-400">
                <KatexProse
                  text={
                    metrics.backbondWeight >= 0.65
                      ? 'Narrow $\\Delta E_{\\pi^*}$ drives strong $d_\\pi \\to \\pi^*$ population, lowering the complex $\\mathrm{HOMO}$ toward a metallocyclopropane.'
                      : metrics.sigmaWeight > metrics.backbondWeight + 0.15
                        ? 'Forward $\\pi \\to d_\\sigma$ donation stabilizes the complex $\\sigma$ bond while wide $\\Delta E_{\\pi^*}$ limits alkene pyramidalization.'
                        : 'Push–pull synergy lowers both $\\sigma$ and $(d_\\pi + \\pi^*)$ MOs simultaneously while lengthening $\\mathrm{C=C}$.'
                  }
                />
              </p>

              {/* Two-Channel Synergistic Balance Bars (mirroring HSAB Term 1 / Term 2 bars) */}
              <div className="mt-3 grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2 dark:border-slate-800">
                <div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      Channel 1 · Forward Donation (<KatexInline tex="\pi \to d_\sigma" />)
                    </span>
                    <span className="font-semibold text-sky-700 tabular-nums dark:text-sky-400">
                      {Math.round(metrics.sigmaWeight * 100)}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-sm bg-sky-600 transition-all duration-200 dark:bg-sky-500"
                      style={{ width: `${Math.round(metrics.sigmaWeight * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      Channel 2 · Backbonding (<KatexInline tex="d_\pi \to \pi^*" />)
                    </span>
                    <span className="font-semibold text-teal-700 tabular-nums dark:text-teal-400">
                      {Math.round(metrics.backbondWeight * 100)}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-sm bg-teal-600 transition-all duration-200 dark:bg-teal-500"
                      style={{ width: `${Math.round(metrics.backbondWeight * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
