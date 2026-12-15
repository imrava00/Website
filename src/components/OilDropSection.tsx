import { useEffect, useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { CheckCircle2, Pause, Play, Plus, RotateCcw, Zap } from 'lucide-react';
import { KatexInline } from './KatexInline';
import { OilDropViewer3D } from './OilDropViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

const G = 9.80665;
const RHO_OIL = 860; // kg/m^3
const RHO_AIR = 1.225; // kg/m^3
const ETA_AIR = 1.81e-5; // Pa*s
const PLATE_GAP_M = 0.016; // 1.60 cm
const E_CHARGE = 1.602176634e-19; // C

interface DropletSpec {
  id: number;
  radiusUm: number;
  quantumN: number;
}

interface RecordedMeasurement {
  id: number;
  radiusUm: number;
  voltageV: number;
  chargeC: number;
  multiple: number;
}

const PRESET_DROPLETS: Array<{ radiusUm: number; quantumN: number }> = [
  { radiusUm: 0.92, quantumN: 2 },
  { radiusUm: 1.15, quantumN: 4 },
  { radiusUm: 0.78, quantumN: 1 },
  { radiusUm: 1.32, quantumN: 5 },
  { radiusUm: 1.04, quantumN: 3 },
];

export function OilDropSection() {
  const [dropletIndex, setDropletIndex] = useState(0);
  const [quantumN, setQuantumN] = useState(PRESET_DROPLETS[0].quantumN);
  const [plateVoltage, setPlateVoltage] = useState(0); // 0 to 1200 V
  const [fieldEnabled, setFieldEnabled] = useState(true);
  const [isRunning, setIsRunning] = useState(true);
  const [dropYMm, setDropYMm] = useState(4.0); // 0 (top plate) to 16 (bottom plate)
  const [records, setRecords] = useState<RecordedMeasurement[]>([]);

  const activeDroplet: DropletSpec = useMemo(() => {
    const base = PRESET_DROPLETS[dropletIndex % PRESET_DROPLETS.length];
    return {
      id: dropletIndex + 1,
      radiusUm: base.radiusUm,
      quantumN,
    };
  }, [dropletIndex, quantumN]);

  const physics = useMemo(() => {
    const r = activeDroplet.radiusUm * 1e-6; // m
    const volume = (4 / 3) * Math.PI * Math.pow(r, 3);
    const effectiveMass = volume * (RHO_OIL - RHO_AIR); // kg
    const weightN = effectiveMass * G; // downward force (N)

    const q = activeDroplet.quantumN * E_CHARGE; // C
    const effectiveV = fieldEnabled ? plateVoltage : 0;
    const eField = effectiveV / PLATE_GAP_M; // V/m
    const electricForceN = q * eField; // upward force (N)

    // Net downward force: weight - electricForce; terminal velocity via Stokes drag 6*pi*eta*r*v = F_net
    const netDownwardN = weightN - electricForceN;
    const terminalVelocityMs = netDownwardN / (6 * Math.PI * ETA_AIR * r); // + means falling down
    const terminalVelocityMmS = terminalVelocityMs * 1000;

    // Exact balance voltage: q * (V_bal / d) = m_eff * g
    const balanceVoltage = (weightN * PLATE_GAP_M) / q;
    const isBalanced = Math.abs(terminalVelocityMmS) < 0.008 && fieldEnabled;

    // Inferred charge at current voltage assuming balance
    const inferredCharge =
      effectiveV > 1 ? (weightN * PLATE_GAP_M) / effectiveV : 0;

    return {
      effectiveMassFg: effectiveMass * 1e18, // femtograms (10^-18 kg)
      weightN,
      electricForceN,
      terminalVelocityMmS,
      balanceVoltage,
      isBalanced,
      inferredCharge,
    };
  }, [activeDroplet, fieldEnabled, plateVoltage]);

  // Animate vertical droplet position in chamber (0..16 mm)
  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setDropYMm((prev) => {
        // Exaggerate visual speed slightly for smooth interactive feedback while keeping sign & balance exact
        const stepMm = physics.terminalVelocityMmS * 0.25;
        let next = prev + stepMm;
        if (next >= 14.8) next = 1.6;
        if (next <= 1.2) next = 14.4;
        return next;
      });
    }, 50);
    return () => window.clearInterval(timer);
  }, [isRunning, physics.terminalVelocityMmS]);

  const handleSprayNew = () => {
    const nextIdx = (dropletIndex + 1) % PRESET_DROPLETS.length;
    setDropletIndex(nextIdx);
    setQuantumN(PRESET_DROPLETS[nextIdx].quantumN);
    setPlateVoltage(0);
    setDropYMm(3.0);
  };

  const handleIonize = () => {
    // Shift charge by +/- 1e (stay within 1..6e)
    setQuantumN((prev) => {
      const delta = prev >= 5 ? -1 : prev <= 1 ? 1 : Math.random() > 0.5 ? 1 : -1;
      return Math.max(1, Math.min(6, prev + delta));
    });
  };

  const handleSnapBalance = () => {
    setFieldEnabled(true);
    setPlateVoltage(Math.min(1200, Math.round(physics.balanceVoltage)));
  };

  const handleRecord = () => {
    if (!fieldEnabled || plateVoltage <= 0) return;
    const measuredQ = physics.inferredCharge;
    setRecords((prev) => [
      ...prev.slice(-7),
      {
        id: prev.length + 1,
        radiusUm: activeDroplet.radiusUm,
        voltageV: plateVoltage,
        chargeC: measuredQ,
        multiple: measuredQ / E_CHARGE,
      },
    ]);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <ToolChapterKicker toolId="oil-drop" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          Oil Drop Experiment
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Measure terminal fall velocity with the electric field off to determine droplet mass via
          Stokes&apos; law, then tune the plate voltage to suspend the charged oil droplet and
          observe quantization in integer multiples of <KatexInline tex="e" />.
        </p>
      </div>

      {/* Main Two-Zone Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Controls */}
        <div className="space-y-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:col-span-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Droplet #{activeDroplet.id}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Radius <KatexInline tex={`${activeDroplet.radiusUm.toFixed(2)}\\;\\mu\\mathrm{m}`} />{' '}
                · True charge <KatexInline tex={`${quantumN}e`} />
              </p>
            </div>
            <button
              type="button"
              onClick={handleSprayNew}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              New Drop
            </button>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
              <label htmlFor="od-voltage">
                Plate Voltage (<KatexInline tex="V" />)
              </label>
              <span className="font-mono text-blue-700 dark:text-blue-400 tabular-nums">
                {fieldEnabled ? `${plateVoltage} V` : 'Field Off (0 V)'}
              </span>
            </div>
            <input
              id="od-voltage"
              type="range"
              min={0}
              max={1200}
              step={1}
              disabled={!fieldEnabled}
              value={plateVoltage}
              onChange={(e) => setPlateVoltage(Number(e.target.value))}
              className="mt-2 w-full accent-blue-700 dark:accent-blue-500 disabled:opacity-40"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
              <span>0 V</span>
              <span>600 V</span>
              <span>1200 V</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-slate-100 dark:border-slate-800 pt-4">
            <button
              type="button"
              onClick={() => setFieldEnabled((v) => !v)}
              className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                fieldEnabled
                  ? 'border-slate-900 dark:border-blue-600 bg-slate-900 dark:bg-blue-600 text-white'
                  : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {fieldEnabled ? 'Electric Field: ON' : 'Electric Field: OFF'}
            </button>

            <button
              type="button"
              onClick={handleIonize}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
            >
              <Zap className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              X-Ray Ionize
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 dark:border-slate-800 pt-4">
            <button
              type="button"
              onClick={handleSnapBalance}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-700 dark:bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Suspend Droplet
            </button>
            <button
              type="button"
              onClick={handleRecord}
              disabled={!fieldEnabled || plateVoltage <= 0}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Log <KatexInline tex="q" />
              </span>
            </button>
            <button
              type="button"
              onClick={() => setIsRunning((r) => !r)}
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shrink-0"
              aria-label={isRunning ? 'Pause simulation' : 'Resume simulation'}
            >
              {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Right Microscope Reticle & Quantization Plot */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Parallel-Plate Chamber &amp; Microscope Reticle View
            </span>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {physics.isBalanced ? (
                <>
                  Suspended (<KatexInline tex="qE = mg" />)
                </>
              ) : physics.terminalVelocityMmS > 0 ? (
                'Droplet falling'
              ) : (
                'Droplet rising'
              )}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* 3D Condenser Chamber + Reticle View */}
            <Viewer3DErrorBoundary viewerName="3D Millikan condenser chamber" className="md:col-span-7">
              <OilDropViewer3D
                dropletId={activeDroplet.id}
                radiusUm={activeDroplet.radiusUm}
                quantumN={quantumN}
                plateVoltage={plateVoltage}
                fieldEnabled={fieldEnabled}
                dropYMm={dropYMm}
                weightN={physics.weightN}
                electricForceN={physics.electricForceN}
                isBalanced={physics.isBalanced}
              />
            </Viewer3DErrorBoundary>

            {/* Quantization Ledger */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-4 md:col-span-5">
              <div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Logged Charge Quantization
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Suspend a droplet and click{' '}
                  <span className="font-semibold">
                    Log <KatexInline tex="q" />
                  </span>{' '}
                  to verify integer multiples of <KatexInline tex="e" />.
                </p>

                {records.length === 0 ? (
                  <div className="mt-6 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 text-center text-xs text-slate-500 dark:text-slate-400">
                    No measurements logged yet. Click Suspend Droplet, then Log{' '}
                    <KatexInline tex="q" />.
                  </div>
                ) : (
                  <div className="mt-3 space-y-1.5">
                    {records.map((rec) => (
                      <div
                        key={rec.id}
                        className="flex items-center justify-between rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs tabular-nums"
                      >
                        <span className="text-slate-600 dark:text-slate-400">
                          #{rec.id} ({rec.voltageV} V)
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          <KatexInline
                            tex={`${(rec.chargeC / 1e-19).toFixed(2)} \\times 10^{-19}\\;\\mathrm{C}`}
                          />
                        </span>
                        <span className="font-semibold text-blue-700 dark:text-blue-400">
                          <KatexInline tex={`${rec.multiple.toFixed(2)}e`} />
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {records.length > 0 && (
                <button
                  type="button"
                  onClick={() => setRecords([])}
                  className="mt-4 self-end text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Clear Log
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fixed-Height Quantitative Readout Box */}
      <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Effective Droplet Mass</p>
            <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              <KatexInline tex={`${physics.effectiveMassFg.toFixed(2)} \\times 10^{-18}\\;\\mathrm{kg}`} />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="m_{\mathrm{eff}} = \dfrac{4}{3}\pi r^3(\rho_{\mathrm{oil}}-\rho_{\mathrm{air}})" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Vertical Velocity</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {physics.terminalVelocityMmS >= 0 ? '+' : ''}
              {physics.terminalVelocityMmS.toFixed(3)} <KatexInline tex="\mathrm{mm/s}" />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="v_y = \dfrac{m_{\mathrm{eff}}g - qE}{6\pi\eta r}" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Exact Balance Voltage</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {physics.balanceVoltage.toFixed(1)} V
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="V_{\mathrm{bal}} = \dfrac{m_{\mathrm{eff}} g d}{q}" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Elementary Charge Step</p>
            <p className="mt-1 text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              <KatexInline tex="1.602 \times 10^{-19}\;\mathrm{C}" />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="q = n\,e \;(n \in \mathbb{Z}^+)" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
