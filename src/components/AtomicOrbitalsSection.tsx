import { useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import {
  ATOMIC_ORBITALS,
  SUBSHELL_ORDER,
  getMeanRadiusA0,
  type OrbitalKind,
  type SubshellId,
} from '../data/orbitals';
import { KatexInline, KatexProse } from './KatexInline';
import { LatexSelect } from './LatexSelect';
import { OrbitalCrossSection2D } from './OrbitalCrossSection2D';
import { OrbitalSubshellPanel } from './OrbitalSubshellPanel';
import { OrbitalViewer3D } from './OrbitalViewer3D';
import { RadialWavefunctionPlot } from './RadialWavefunctionPlot';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

export function AtomicOrbitalsSection() {
  const [selectedSubshell, setSelectedSubshell] = useState<SubshellId>('3d');
  const [selectedOrbitalId, setSelectedOrbitalId] = useState<OrbitalKind>('3dz2');
  const [probeR, setProbeR] = useState<number>(10.5);

  const subshellOrbitals = useMemo(
    () => ATOMIC_ORBITALS.filter((o) => o.subshell === selectedSubshell),
    [selectedSubshell]
  );

  const activeOrbital = useMemo(
    () =>
      ATOMIC_ORBITALS.find((o) => o.id === selectedOrbitalId) ??
      subshellOrbitals[0] ??
      ATOMIC_ORBITALS[0],
    [selectedOrbitalId, subshellOrbitals]
  );

  const handleSelectSubshell = (subshell: SubshellId) => {
    setSelectedSubshell(subshell);
    const first = ATOMIC_ORBITALS.find((o) => o.subshell === subshell);
    if (first) {
      setSelectedOrbitalId(first.id);
      setProbeR(getMeanRadiusA0(first.n, first.l));
    }
  };

  const handleSelectOrbital = (orbId: OrbitalKind) => {
    setSelectedOrbitalId(orbId);
    const target = ATOMIC_ORBITALS.find((o) => o.id === orbId);
    if (target) {
      setProbeR((prev) => Math.min(target.rMaxPlotA0, Math.max(0.4, prev)));
    }
  };

  const hydrogenEnergyEv = (-13.6057 / (activeOrbital.n * activeOrbital.n)).toFixed(2);
  const meanRadiusA0 = getMeanRadiusA0(activeOrbital.n, activeOrbital.l).toFixed(1);

  return (
    <section id="atomic-orbitals" className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
          <div className="max-w-3xl">
            <ToolChapterKicker toolId="atomic-orbitals" />
            <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
              Hydrogenic Atomic Orbitals
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Inspect separable hydrogenic wavefunctions{' '}
              <KatexInline tex="\psi_{n,l,m_l}(r,\theta,\phi) = R_{n,l}(r)\,Y_l^{m_l}(\theta,\phi)" />,
              radial distribution &amp; shell penetration, 2D nodal slices, and 3D phase lobes.
            </p>
          </div>

          {/* Subshell Selector */}
          <div className="flex flex-col gap-1 self-start sm:self-auto sm:min-w-[170px]">
            <label htmlFor="orbital-subshell-select" className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Subshell
            </label>
            <LatexSelect
              id="orbital-subshell-select"
              ariaLabel="Select atomic subshell"
              value={selectedSubshell}
              onChange={(val) => handleSelectSubshell(val as SubshellId)}
              options={SUBSHELL_ORDER.map((sub) => ({
                value: sub,
                label: (
                  <span>
                    <KatexInline tex={sub} /> Subshell
                  </span>
                ),
              }))}
            />
          </div>
        </div>

        {/* Orbital Orientation Selector */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="orbital-orientation-select"
              className="text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Real Orbital (<KatexInline tex={selectedSubshell} />):
            </label>
            <LatexSelect
              id="orbital-orientation-select"
              ariaLabel="Select real hydrogenic atomic orbital"
              value={activeOrbital.id}
              onChange={(val) => handleSelectOrbital(val as OrbitalKind)}
              className="min-w-[230px]"
              options={subshellOrbitals.map((orb) => ({
                value: orb.id,
                label: (
                  <span className="flex items-center gap-1.5">
                    <KatexInline tex={orb.labelTex} />
                    <span className="text-slate-500 dark:text-slate-400">
                      (<KatexInline tex={orb.mlTex} />)
                    </span>
                  </span>
                ),
              }))}
            />
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Selected: <KatexInline tex={`\\psi_{${activeOrbital.labelTex}}`} />
          </span>
        </div>

        {/* Main Split: Wavefunction Breakdown + 3D/2D Orbital Viewers */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Quantum Numbers, Wavefunction Equations, Radial Plot */}
          <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Real Atomic Orbital</p>
                <p className="mt-0.5 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  <KatexInline tex={`\\psi_{${activeOrbital.labelTex}}(r,\\theta,\\phi)`} />
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Hydrogen Energy &amp; Mean Radius</p>
                <p className="mt-0.5 text-sm font-semibold text-blue-700 tabular-nums sm:text-base dark:text-blue-400">
                  <KatexInline
                    tex={`E_${activeOrbital.n} = ${hydrogenEnergyEv}\\text{ eV}\\;\\cdot\\;\\langle r \\rangle = ${meanRadiusA0}\\,a_0`}
                  />
                </p>
              </div>
            </div>

            {/* Quantum Numbers & Node Count Grid */}
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white px-2 py-2.5 text-center dark:border-slate-800 dark:bg-slate-950">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <KatexInline tex="n" />
                </p>
                <p className="mt-1 font-latex text-base font-semibold text-slate-900 dark:text-slate-100">
                  {activeOrbital.n}
                </p>
              </div>
              <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white px-2 py-2.5 text-center dark:border-slate-800 dark:bg-slate-950">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <KatexInline tex="l" />
                </p>
                <p className="mt-1 font-latex text-base font-semibold text-slate-900 dark:text-slate-100">
                  {activeOrbital.l}
                </p>
              </div>
              <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white px-2 py-2.5 text-center dark:border-slate-800 dark:bg-slate-950">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <KatexInline tex="m_l" />
                </p>
                <p className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                  <KatexInline tex={activeOrbital.mlTex.replace('m_l = ', '').split('\\;')[0]} />
                </p>
              </div>
              <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white px-2 py-2.5 text-center dark:border-slate-800 dark:bg-slate-950">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Radial</p>
                <p className="mt-1 font-latex text-base font-semibold text-slate-900 dark:text-slate-100">
                  {activeOrbital.radialNodes}
                </p>
              </div>
              <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white px-2 py-2.5 text-center dark:border-slate-800 dark:bg-slate-950">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Angular</p>
                <p className="mt-1 font-latex text-base font-semibold text-slate-900 dark:text-slate-100">
                  {activeOrbital.angularNodes}
                </p>
              </div>
              <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white px-2 py-2.5 text-center dark:border-slate-800 dark:bg-slate-950">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Nodes</p>
                <p className="mt-1 font-latex text-base font-semibold text-blue-700 dark:text-blue-400">
                  {activeOrbital.totalNodes}
                </p>
              </div>
            </div>

            {/* Exact Wavefunction Formulas */}
            <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-950">
              <div>
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Radial Part <KatexInline tex="R_{n,l}(r)" />
                </p>
                <div className="mt-1.5 text-[13px] leading-relaxed text-slate-900 sm:text-sm dark:text-slate-100">
                  <KatexInline tex={activeOrbital.radialTex} />
                </div>
              </div>

              <div className="border-t border-slate-100 pt-2.5 dark:border-slate-800">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Angular Harmonic <KatexInline tex="Y(\theta,\phi)" />
                </p>
                <div className="mt-1.5 text-[13px] leading-relaxed text-slate-900 sm:text-sm dark:text-slate-100">
                  <KatexInline tex={activeOrbital.angularTex} />
                </div>
              </div>

              <div className="border-t border-slate-100 pt-2.5 dark:border-slate-800">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Full Cartesian Wavefunction
                </p>
                <div className="mt-1.5 text-[13px] leading-relaxed text-slate-900 sm:text-sm dark:text-slate-100">
                  <KatexInline tex={activeOrbital.cartesianTex} />
                </div>
              </div>

              <div className="border-t border-slate-100 pt-2.5 dark:border-slate-800">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Nodal Surfaces (<KatexInline tex="\psi = 0" />)
                </p>
                <div className="mt-1 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                  <KatexInline tex={activeOrbital.nodalSurfacesTex} />
                </div>
              </div>
            </div>

            {/* Interactive Radial Wavefunction / Probability Plot */}
            <RadialWavefunctionPlot
              orbital={activeOrbital}
              probeR={probeR}
              onChangeProbeR={setProbeR}
            />

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <KatexProse text={activeOrbital.summary} />
            </p>
          </div>

          {/* Right Column: 3D Orbital Phase Viewer + 2D Planar Cross-Section */}
          <div className="lg:col-span-6">
            <Viewer3DErrorBoundary viewerName="3D atomic orbital viewer" resetKey={activeOrbital.id}>
              <OrbitalViewer3D orbital={activeOrbital} />
            </Viewer3DErrorBoundary>

            <OrbitalCrossSection2D orbital={activeOrbital} probeR={probeR} />
          </div>
        </div>

        {/* Lower Analytical Band: Subshell Penetration & Expectation Values */}
        <OrbitalSubshellPanel
          activeOrbital={activeOrbital}
          onSelectSubshell={handleSelectSubshell}
        />
      </div>
    </section>
  );
}

