import { useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { RotateCcw, Scale } from 'lucide-react';
import { KatexInline } from './KatexInline';
import { CathodeRayViewer3D, type CathodeRayPhysics } from './CathodeRayViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

const E_OVER_M = 1.75882001076e11; // C/kg (CODATA)
const PLATE_GAP_M = 0.02; // 2.0 cm plate separation
const PLATE_LEN_M = 0.08; // 8.0 cm deflection region
const DRIFT_LEN_M = 0.14; // 14.0 cm drift to ZnS screen

const CATHODE_MATERIALS = [
  { id: 'copper', name: 'Copper', symbolTex: '\\mathrm{Cu}', workFnTex: '4.65\\;\\mathrm{eV}' },
  { id: 'platinum', name: 'Platinum', symbolTex: '\\mathrm{Pt}', workFnTex: '5.65\\;\\mathrm{eV}' },
  { id: 'aluminum', name: 'Aluminum', symbolTex: '\\mathrm{Al}', workFnTex: '4.28\\;\\mathrm{eV}' },
] as const;

export function CathodeRaySection() {
  const [acceleratingVoltage, setAcceleratingVoltage] = useState<number>(1500); // V
  const [plateVoltage, setPlateVoltage] = useState<number>(60); // V (top - bottom)
  const [magneticFieldMt, setMagneticFieldMt] = useState<number>(0); // mT (+z out of screen)
  const [cathodeMaterial, setCathodeMaterial] = useState<string>('copper');
  const [showFieldVectors, setShowFieldVectors] = useState<boolean>(true);

  const physics = useMemo<CathodeRayPhysics>(() => {
    const vx = Math.sqrt(2 * E_OVER_M * acceleratingVoltage); // m/s
    const eField = plateVoltage / PLATE_GAP_M; // V/m (downward if plateVoltage > 0)
    const bField = magneticFieldMt * 1e-3; // Tesla

    // Net vertical acceleration a_y = (e/m) * (E - vx * B)
    const accelY = E_OVER_M * (eField - vx * bField); // m/s^2
    const tPlate = PLATE_LEN_M / vx;
    const tDrift = DRIFT_LEN_M / vx;

    const yExitM = 0.5 * accelY * tPlate * tPlate;
    const yExitMm = yExitM * 1000;
    const vyExit = accelY * tPlate;
    const yScreenM = yExitM + vyExit * tDrift;
    const yScreenMm = yScreenM * 1000;

    // Clamped deflection for CRT screen visualization (+/- 46 mm physical tube radius)
    const hitPlate = Math.abs(yExitMm) >= 23.4;
    const clipped = Math.abs(yScreenMm) > 46;
    const clampedScreenMm = Math.max(-46, Math.min(46, yScreenMm));

    // Balance magnetic field needed for zero deflection (E = vx * B)
    const balanceBMt = (eField / vx) * 1e3;
    const isBalanced =
      Math.abs(yScreenMm) < 0.35 && (Math.abs(plateVoltage) > 0 || Math.abs(magneticFieldMt) > 0);

    return {
      vx,
      eField,
      bField,
      yExitMm,
      yScreenMm,
      clampedScreenMm,
      clipped,
      balanceBMt,
      isBalanced,
      hitPlate,
    };
  }, [acceleratingVoltage, plateVoltage, magneticFieldMt]);

  const handleBalanceFields = () => {
    const clamped = Math.max(-2.5, Math.min(2.5, Number(physics.balanceBMt.toFixed(3))));
    setMagneticFieldMt(clamped);
  };

  const handleReset = () => {
    setAcceleratingVoltage(1500);
    setPlateVoltage(60);
    setMagneticFieldMt(0);
    setCathodeMaterial('copper');
  };

  const activeCathode = CATHODE_MATERIALS.find((c) => c.id === cathodeMaterial) ?? CATHODE_MATERIALS[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <ToolChapterKicker toolId="cathode-ray" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          Cathode Ray Tube Experiment
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Investigate how electrons emitted from a heated cathode accelerate through anode slits
          and deflect under crossed electric and magnetic fields, confirming a universal
          charge-to-mass ratio independent of cathode material.
        </p>
      </div>

      {/* Main Two-Zone Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Control Column */}
        <div className="space-y-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
              <label htmlFor="crt-vacc">
                Accelerating Voltage (<KatexInline tex="V_{\mathrm{acc}}" />)
              </label>
              <span className="font-mono text-blue-700 dark:text-blue-400 tabular-nums">
                {acceleratingVoltage} V
              </span>
            </div>
            <input
              id="crt-vacc"
              type="range"
              min={500}
              max={3000}
              step={50}
              value={acceleratingVoltage}
              onChange={(e) => setAcceleratingVoltage(Number(e.target.value))}
              className="mt-2 w-full accent-blue-700"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
              <span>500 V</span>
              <span>3000 V</span>
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
              <label htmlFor="crt-vplate">
                Deflection Plate Voltage (<KatexInline tex="V_p" />)
              </label>
              <span className="font-mono text-blue-700 dark:text-blue-400 tabular-nums">
                {plateVoltage > 0 ? `+${plateVoltage}` : plateVoltage} V
              </span>
            </div>
            <input
              id="crt-vplate"
              type="range"
              min={-140}
              max={140}
              step={5}
              value={plateVoltage}
              onChange={(e) => setPlateVoltage(Number(e.target.value))}
              className="mt-2 w-full accent-blue-700 dark:accent-blue-500"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
              <span>-140 V (Top -)</span>
              <span>0 V</span>
              <span>+140 V (Top +)</span>
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
              <label htmlFor="crt-bfield">
                Magnetic Field (<KatexInline tex="B" />)
              </label>
              <span className="font-mono text-blue-700 dark:text-blue-400 tabular-nums">
                {magneticFieldMt.toFixed(2)} mT
              </span>
            </div>
            <input
              id="crt-bfield"
              type="range"
              min={-2.5}
              max={2.5}
              step={0.05}
              value={magneticFieldMt}
              onChange={(e) => setMagneticFieldMt(Number(e.target.value))}
              className="mt-2 w-full accent-blue-700 dark:accent-blue-500"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
              <span>-2.50 mT</span>
              <span>0 mT</span>
              <span>+2.50 mT</span>
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
            <label htmlFor="crt-cathode-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Cathode Metal
            </label>
            <select
              id="crt-cathode-select"
              value={cathodeMaterial}
              onChange={(e) => setCathodeMaterial(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer"
            >
              {CATHODE_MATERIALS.map((mat) => (
                <option key={mat.id} value={mat.id}>
                  {mat.name}
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {activeCathode.name} (<KatexInline tex={activeCathode.symbolTex} />, work function{' '}
              <KatexInline tex={activeCathode.workFnTex} />) yields identical{' '}
              <KatexInline tex="e/m_e" />.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 dark:border-slate-800 pt-4">
            <button
              type="button"
              onClick={handleBalanceFields}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-700 dark:bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
            >
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              Balance Fields (<KatexInline tex="E = vB" />)
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          <label className="flex items-center gap-2 pt-1 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
            <input
              type="checkbox"
              checked={showFieldVectors}
              onChange={(e) => setShowFieldVectors(e.target.checked)}
              className="rounded border-slate-300 dark:border-slate-700 accent-blue-700 dark:accent-blue-500"
            />
            <span>
              Show <KatexInline tex="E" /> and <KatexInline tex="B" /> field overlays
            </span>
          </label>
        </div>

        {/* Right 3D Apparatus Viewport */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              3D Evacuated Glass Discharge Tube &amp; Helmholtz Apparatus
            </span>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {physics.isBalanced
                ? 'Fields Balanced (Zero Deflection)'
                : physics.hitPlate
                  ? 'Beam intercepted by deflection plate'
                  : `Screen deflection: ${physics.yScreenMm >= 0 ? '+' : ''}${physics.yScreenMm.toFixed(1)} mm`}
            </span>
          </div>

          <Viewer3DErrorBoundary viewerName="3D cathode ray tube viewer" className="mt-4">
            <CathodeRayViewer3D
              acceleratingVoltage={acceleratingVoltage}
              plateVoltage={plateVoltage}
              magneticFieldMt={magneticFieldMt}
              cathodeMaterial={cathodeMaterial}
              showFieldVectors={showFieldVectors}
              physics={physics}
            />
          </Viewer3DErrorBoundary>
        </div>
      </div>

      {/* Fixed-Height Quantitative Readout Box */}
      <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Electron Velocity</p>
            <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              <KatexInline tex={`${(physics.vx / 1e7).toFixed(3)} \\times 10^7\\;\\mathrm{m/s}`} />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="v_x = \sqrt{2(e/m_e)V_{\mathrm{acc}}}" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Electric Field Strength</p>
            <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              <KatexInline tex={`${(physics.eField / 1000).toFixed(2)}\\;\\mathrm{kV/m}`} />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="E = V_p / d \;(d = 2.0\;\mathrm{cm})" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Screen Deflection</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {physics.hitPlate
                ? 'Plate Hit'
                : `${physics.yScreenMm >= 0 ? '+' : ''}${physics.yScreenMm.toFixed(2)} mm`}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\Delta y \propto \dfrac{e}{m_e}(E - v_x B)" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Measured Charge-to-Mass</p>
            <p className="mt-1 text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              <KatexInline tex="1.759 \times 10^{11}\;\mathrm{C/kg}" />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\dfrac{e}{m_e} = \dfrac{E^2}{2 V_{\mathrm{acc}} B^2}" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
