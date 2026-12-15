import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import { KatexInline } from './KatexInline';
import { GoldFoilViewer3D, type AlphaTrack3D } from './GoldFoilViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

interface TargetFoil {
  id: 'au' | 'ag' | 'al';
  name: string;
  symbol: string;
  z: number;
  color: string;
}

const TARGET_FOILS: TargetFoil[] = [
  { id: 'au', name: 'Gold Foil', symbol: 'Au', z: 79, color: '#F59E0B' },
  { id: 'ag', name: 'Silver Foil', symbol: 'Ag', z: 47, color: '#94A3B8' },
  { id: 'al', name: 'Aluminum Foil', symbol: 'Al', z: 13, color: '#CBD5E1' },
];

type AlphaParticleTrack = AlphaTrack3D;

function computeRutherfordAngleDeg(
  bFm: number,
  zTarget: number,
  energyMeV: number,
  model: 'nuclear' | 'plum-pudding'
): number {
  if (model === 'plum-pudding') {
    // Thomson diffuse sphere yields negligible deflections (< 0.05 deg)
    return Math.min(0.4, (0.04 * zTarget) / (energyMeV * 10));
  }
  // r_min = 2 * Z * k_e * e^2 / K_alpha = 2 * Z * 1.44 MeV*fm / K_alpha
  const rMinFm = (2 * zTarget * 1.43996) / energyMeV;
  const absB = Math.max(0.25, Math.abs(bFm));
  const thetaRad = 2 * Math.atan(rMinFm / (2 * absB));
  return (thetaRad * 180) / Math.PI;
}

export function GoldFoilSection() {
  const [model, setModel] = useState<'nuclear' | 'plum-pudding'>('nuclear');
  const [foilId, setFoilId] = useState<'au' | 'ag' | 'al'>('au');
  const [energyMeV, setEnergyMeV] = useState<number>(5.5); // Ra/Po alpha energy
  const [detectorAngle, setDetectorAngle] = useState<number>(15);
  const [isRunning, setIsRunning] = useState<boolean>(true);

  const [counts, setCounts] = useState({
    total: 0,
    forward: 0, // < 5 deg
    deflected: 0, // 5 - 90 deg
    backscattered: 0, // > 90 deg
  });

  const [recentTracks, setRecentTracks] = useState<AlphaParticleTrack[]>([]);
  const nextIdRef = useRef(1);

  const activeFoil = TARGET_FOILS.find((f) => f.id === foilId) ?? TARGET_FOILS[0];

  // Distance of closest approach (head-on, b=0) in femtometers
  const closestApproachFm = useMemo(() => {
    return (2 * activeFoil.z * 1.43996) / energyMeV;
  }, [activeFoil.z, energyMeV]);

  const fireParticles = useCallback(
    (batchSize: number) => {
      let forwardInc = 0;
      let deflectedInc = 0;
      let backInc = 0;
      const spawned: AlphaParticleTrack[] = [];

      for (let i = 0; i < batchSize; i += 1) {
        // Sample impact parameter across atomic lattice cross-section.
        // Most alphas traverse far from the tiny nucleus, while a small fraction probe near it
        // so students witness both the 99% straight-through majority and rare >90 deg rebounds.
        const u = Math.random();
        const bFm = u < 0.84 ? 900 + Math.random() * 8000 : 2 + Math.pow(Math.random(), 2.2) * 450;
        const angleDeg = computeRutherfordAngleDeg(bFm, activeFoil.z, energyMeV, model);

        if (angleDeg < 5) forwardInc += 1;
        else if (angleDeg <= 90) deflectedInc += 1;
        else backInc += 1;

        if (i >= batchSize - 10) {
          spawned.push({
            id: nextIdRef.current++,
            angleDeg,
            sign: Math.random() > 0.5 ? 1 : -1,
          });
        }
      }

      setCounts((prev) => ({
        total: prev.total + batchSize,
        forward: prev.forward + forwardInc,
        deflected: prev.deflected + deflectedInc,
        backscattered: prev.backscattered + backInc,
      }));

      setRecentTracks((prev) => [...prev.slice(-14), ...spawned].slice(-18));
    },
    [activeFoil.z, energyMeV, model]
  );

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      fireParticles(12);
    }, 320);
    return () => window.clearInterval(timer);
  }, [isRunning, fireParticles]);

  const handleReset = () => {
    setCounts({ total: 0, forward: 0, deflected: 0, backscattered: 0 });
    setRecentTracks([]);
  };

  // Relative Rutherford differential cross-section at selected detector angle: csc^4(theta/2)
  const relativeIntensity = useMemo(() => {
    if (model === 'plum-pudding') {
      return detectorAngle < 2 ? 1.0 : 0.0;
    }
    const rad = Math.max(5, detectorAngle) * (Math.PI / 180);
    const s = Math.sin(rad / 2);
    return 1 / Math.pow(s, 4);
  }, [detectorAngle, model]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <ToolChapterKicker toolId="gold-foil" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          Gold Foil Experiment
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Fire high-energy <KatexInline tex="\alpha" /> particles at thin metal foils to compare
          Thomson&apos;s diffuse plum-pudding model against Rutherford&apos;s dense nuclear atom,
          observing rare wide-angle rebounds and <KatexInline tex="\csc^4(\theta/2)" />{' '}
          scattering.
        </p>
      </div>

      {/* Main Two-Zone Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Controls */}
        <div className="space-y-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:col-span-4">
          <div>
            <label htmlFor="gf-model-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Atomic Model
            </label>
            <select
              id="gf-model-select"
              value={model}
              onChange={(e) => {
                setModel(e.target.value as 'nuclear' | 'plum-pudding');
                handleReset();
              }}
              className="mt-2 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer"
            >
              <option value="nuclear">Rutherford Nuclear</option>
              <option value="plum-pudding">Plum Pudding</option>
            </select>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
            <label htmlFor="gf-foil-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Target Foil
            </label>
            <select
              id="gf-foil-select"
              value={foilId}
              onChange={(e) => {
                setFoilId(e.target.value as 'au' | 'ag' | 'al');
                handleReset();
              }}
              className="mt-2 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer"
            >
              {TARGET_FOILS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name.replace(' Foil', '')}
                </option>
              ))}
            </select>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
              <label htmlFor="gf-energy">
                Alpha Energy (<KatexInline tex="K_\alpha" />)
              </label>
              <span className="font-mono text-blue-700 dark:text-blue-400 tabular-nums">
                {energyMeV.toFixed(1)} MeV
              </span>
            </div>
            <input
              id="gf-energy"
              type="range"
              min={4.0}
              max={8.0}
              step={0.1}
              value={energyMeV}
              onChange={(e) => setEnergyMeV(Number(e.target.value))}
              className="mt-2 w-full accent-blue-700 dark:accent-blue-500"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
              <span>4.0 MeV</span>
              <span>8.0 MeV</span>
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
              <label htmlFor="gf-angle">
                Microscope Angle (<KatexInline tex="\theta" />)
              </label>
              <span className="font-mono text-blue-700 dark:text-blue-400 tabular-nums">{detectorAngle}°</span>
            </div>
            <input
              id="gf-angle"
              type="range"
              min={0}
              max={175}
              step={5}
              value={detectorAngle}
              onChange={(e) => setDetectorAngle(Number(e.target.value))}
              className="mt-2 w-full accent-blue-700 dark:accent-blue-500"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
              <span>0° (Forward)</span>
              <span>90°</span>
              <span>175° (Back)</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 dark:border-slate-800 pt-4">
            <button
              type="button"
              onClick={() => setIsRunning((r) => !r)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-700 dark:bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
            >
              {isRunning ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  Pause Beam
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Resume Beam
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => fireParticles(250)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              +250 <KatexInline tex="\alpha" />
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
        </div>

        {/* Right 3D Scattering Apparatus & Atomic Cross-Section */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              3D Vacuum Scintillation Chamber &amp; Nuclear Cross-Section
            </span>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {model === 'nuclear'
                ? `${activeFoil.name} · Nuclear Model`
                : `${activeFoil.name} · Plum-Pudding Model`}
            </span>
          </div>

          <Viewer3DErrorBoundary viewerName="3D gold foil scattering viewer" className="mt-4">
            <GoldFoilViewer3D
              model={model}
              foilId={foilId}
              foilSymbol={activeFoil.symbol}
              foilColor={activeFoil.color}
              foilZ={activeFoil.z}
              energyMeV={energyMeV}
              detectorAngle={detectorAngle}
              isRunning={isRunning}
              recentTracks={recentTracks}
            />
          </Viewer3DErrorBoundary>
        </div>
      </div>

      {/* Fixed-Height Quantitative Readout Box */}
      <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Total <KatexInline tex="\alpha" /> Fired
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {counts.total.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Live beam count</p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Forward (&lt; 5°)</p>
            <p className="mt-1 font-mono text-xl font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {counts.forward.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {counts.total > 0
                ? `${((counts.forward / counts.total) * 100).toFixed(1)}% undeflected`
                : '0.0% undeflected'}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Wide-Angle (5°–90°)</p>
            <p className="mt-1 font-mono text-xl font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
              {counts.deflected.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Coulomb deflection</p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Backscattered (&gt; 90°)</p>
            <p className="mt-1 font-mono text-xl font-semibold text-rose-700 dark:text-rose-400 tabular-nums">
              {counts.backscattered.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {model === 'plum-pudding' ? 'Zero predicted' : 'Direct nuclear recoil'}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Closest Approach</p>
            <p className="mt-1 font-mono text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {model === 'nuclear' ? `${closestApproachFm.toFixed(1)} fm` : 'Penetrates'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline
                tex={`I(${detectorAngle}^\\circ) \\propto ${relativeIntensity.toFixed(1)}`}
              />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
