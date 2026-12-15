import { useMemo, useState } from 'react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';
import { LatexInlineText } from '../LatexDocument';
import { erfApprox, evalBesselJ, evalJ0 } from './helpers';

function PdeCharacteristicsWaveVisual() {
  const [preset, setPreset] = useState<'gaussian-plucked' | 'velocity-kick' | 'fixed-reflection'>(
    'gaussian-plucked',
  );
  const [time, setTime] = useState(0.75);

  const c = 1;
  const w = 640;
  const h = 290;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const isHalfLine = preset === 'fixed-reflection';
  const xMin = isHalfLine ? 0 : -2.6;
  const xMax = isHalfLine ? 3.2 : 2.6;
  const yMin = -1.15;
  const yMax = 1.15;
  const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const mapY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

  const { totalPath, rightPath, leftPath } = useMemo(() => {
    const fGauss = (s: number) => Math.exp(-10 * s * s);
    const fOddHalf = (s: number) => {
      if (s >= 0) return Math.exp(-18 * (s - 1.2) * (s - 1.2));
      return -Math.exp(-18 * (-s - 1.2) * (-s - 1.2));
    };

    const tot: string[] = [];
    const rgt: string[] = [];
    const lft: string[] = [];
    const steps = 200;

    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      let uTotal = 0;
      let uRight = 0;
      let uLeft = 0;

      if (preset === 'gaussian-plucked') {
        uRight = 0.5 * fGauss(x - c * time);
        uLeft = 0.5 * fGauss(x + c * time);
        uTotal = uRight + uLeft;
      } else if (preset === 'fixed-reflection') {
        uRight = 0.5 * fOddHalf(x - c * time);
        uLeft = 0.5 * fOddHalf(x + c * time);
        uTotal = uRight + uLeft;
      } else {
        const a = x - c * time;
        const b = x + c * time;
        const k = Math.sqrt(14);
        uTotal = 0.5 * (Math.sqrt(Math.PI) / (2 * k)) * (erfApprox(k * b) - erfApprox(k * a)) * 1.4;
        uRight = 0;
        uLeft = 0;
      }

      const cmd = i === 0 ? 'M' : 'L';
      tot.push(`${cmd} ${mapX(x).toFixed(1)} ${mapY(uTotal).toFixed(1)}`);
      rgt.push(`${cmd} ${mapX(x).toFixed(1)} ${mapY(uRight).toFixed(1)}`);
      lft.push(`${cmd} ${mapX(x).toFixed(1)} ${mapY(uLeft).toFixed(1)}`);
    }

    return {
      totalPath: tot.join(' '),
      rightPath: rgt.join(' '),
      leftPath: lft.join(' '),
    };
  }, [preset, time, xMin, xMax]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Characteristics &amp; D&apos;Alembert Wave Splitting
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            <KatexInline tex={`c = 1,\\quad ct = ${time.toFixed(2)}`} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              preset === 'velocity-kick'
                ? String.raw`u(x,t) = \dfrac{1}{2c}\int_{x-ct}^{x+ct} g(s)\,ds \quad (f \equiv 0)`
                : preset === 'fixed-reflection'
                  ? String.raw`u(x,t) = \dfrac{1}{2}\bigl[f_{\text{odd}}(x-ct) + f_{\text{odd}}(x+ct)\bigr],\quad u(0,t) = 0`
                  : String.raw`u(x,t) = \dfrac{1}{2}\bigl[f(x-ct) + f(x+ct)\bigr] \quad (g \equiv 0)`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="1D wave equation D'Alembert solution decomposing into right-moving and left-moving characteristic waves"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="pde1-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              <line x1={padL} y1={mapY(0)} x2={w - padR} y2={mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={mapX(0)} y1={padT} x2={mapX(0)} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <g clipPath="url(#pde1-clip)">
                {preset !== 'velocity-kick' && (
                  <>
                    <path d={rightPath} fill="none" stroke="var(--diagram-emerald)" strokeWidth={1.8} strokeDasharray="5 4" />
                    <path d={leftPath} fill="none" stroke="var(--diagram-amber)" strokeWidth={1.8} strokeDasharray="5 4" />
                  </>
                )}
                <path d={totalPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.7} />
                {isHalfLine && (
                  <circle cx={mapX(0)} cy={mapY(0)} r={5} fill="var(--diagram-rose)" />
                )}
              </g>
              {isHalfLine && (
                <text x={mapX(0) + 8} y={padT + 14} fill="var(--diagram-rose)" fontSize={10.5} fontWeight={700}>
                  Fixed wall u(0,t)=0
                </text>
              )}
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {preset === 'velocity-kick' ? (
                <>
                  Total displacement <KatexInline tex="u(x,t)" /> (blue): impulse spreads as a flat plateau inside <KatexInline tex="[x_0 - ct, x_0 + ct]" />
                </>
              ) : (
                <>
                  Total <KatexInline tex="u(x,t)" /> (blue) = right wave{' '}
                  <KatexInline tex="\dfrac{1}{2}f(x-ct)" /> (emerald) + left wave <KatexInline tex="\dfrac{1}{2}f(x+ct)" /> (amber)
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['gaussian-plucked', String.raw`Plucked Gaussian ($g = 0$)`],
                ['velocity-kick', String.raw`Velocity Kick ($f = 0$)`],
                ['fixed-reflection', String.raw`Half-Line Fixed End ($u(0,t)=0$)`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setPreset(id);
                  if (id === 'fixed-reflection' && time < 0.8) setTime(1.55);
                }}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  preset === id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="pde1-t" className="font-medium text-slate-700 dark:text-slate-200">
                Propagation Time <KatexInline tex="t" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`t = ${time.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="pde1-t"
              type="range"
              min={0}
              max={2.2}
              step={0.05}
              value={time}
              onChange={(e) => setTime(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function PdeDiffusionCartesianVisual() {
  const [bcPreset, setBcPreset] = useState<'absorbing' | 'unequal-reservoirs' | 'insulated'>('unequal-reservoirs');
  const [tau, setTau] = useState(0.06);

  const w = 640;
  const h = 290;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const mapX = (x: number) => padL + x * plotW;
  const mapY = (y: number) => padT + ((1.25 - y) / 1.4) * plotH;

  const { currentPath, steadyPath } = useMemo(() => {
    const evalU = (x: number, dt: number): number => {
      if (bcPreset === 'absorbing') {
        const mode1 = Math.sin(Math.PI * x) * Math.exp(-Math.PI * Math.PI * dt);
        const mode3 = 0.45 * Math.sin(3 * Math.PI * x) * Math.exp(-9 * Math.PI * Math.PI * dt);
        return mode1 + mode3;
      }
      if (bcPreset === 'unequal-reservoirs') {
        const steady = 1 - 0.8 * x;
        let transient = 0;
        for (let n = 1; n <= 35; n += 1) {
          const signN = n % 2 === 0 ? 1 : -1;
          const bn = -(2 / (n * Math.PI)) * (1 + 0.2 * signN);
          transient += bn * Math.sin(n * Math.PI * x) * Math.exp(-n * n * Math.PI * Math.PI * dt);
        }
        return steady + transient;
      }
      return (
        0.55 +
        0.4 * Math.cos(Math.PI * x) * Math.exp(-Math.PI * Math.PI * dt) +
        0.25 * Math.cos(2 * Math.PI * x) * Math.exp(-4 * Math.PI * Math.PI * dt)
      );
    };

    const evalSteady = (x: number): number => {
      if (bcPreset === 'absorbing') return 0;
      if (bcPreset === 'unequal-reservoirs') return 1 - 0.8 * x;
      return 0.55;
    };

    const cur: string[] = [];
    const std: string[] = [];
    const steps = 160;
    for (let i = 0; i <= steps; i += 1) {
      const x = i / steps;
      const cmd = i === 0 ? 'M' : 'L';
      cur.push(`${cmd} ${mapX(x).toFixed(1)} ${mapY(evalU(x, tau)).toFixed(1)}`);
      std.push(`${cmd} ${mapX(x).toFixed(1)} ${mapY(evalSteady(x)).toFixed(1)}`);
    }
    return { currentPath: cur.join(' '), steadyPath: std.join(' ') };
  }, [bcPreset, tau]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Diffusion Modes &amp; Boundary-Condition Steady States
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            <KatexInline tex={`\\dfrac{Dt}{L^2} = ${tau.toFixed(3)}`} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              bcPreset === 'absorbing'
                ? String.raw`C(0,t)=C(L,t)=0:\quad C(x,t)=\sum_{n=1}^\infty B_n \sin\!\left(\dfrac{n\pi x}{L}\right)e^{-(n\pi/L)^2 Dt}`
                : bcPreset === 'unequal-reservoirs'
                  ? String.raw`C(0,t)=1,\;C(L,t)=0.2:\quad C(x,t)=C_{\text{ss}}(x)+\sum_{n=1}^\infty B_n\sin\!\left(\dfrac{n\pi x}{L}\right)e^{-(n\pi/L)^2 Dt}`
                  : String.raw`C_x(0,t)=C_x(L,t)=0:\quad C(x,t)=a_0+\sum_{n=1}^\infty a_n\cos\!\left(\dfrac{n\pi x}{L}\right)e^{-(n\pi/L)^2 Dt}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="1D Fick diffusion concentration profile relaxing toward its steady state"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="pde2-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              <line x1={padL} y1={mapY(0)} x2={w - padR} y2={mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={mapX(0)} y1={padT} x2={mapX(0)} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={mapX(1)} y1={padT} x2={mapX(1)} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <g clipPath="url(#pde2-clip)">
                <path d={steadyPath} fill="none" stroke="var(--diagram-amber)" strokeWidth={2} strokeDasharray="6 4" />
                <path d={currentPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.7} />
              </g>
              <text x={mapX(0) + 4} y={h - 14} fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600}>
                x = 0
              </text>
              <text x={mapX(1) - 28} y={h - 14} fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600}>
                x = L
              </text>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Instantaneous profile <KatexInline tex="C(x,t)" /> (blue) relaxing toward steady state{' '}
              <KatexInline tex={bcPreset === 'insulated' ? '\\bar{C}' : 'C_{\\text{ss}}(x)'} /> (dashed amber)
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['unequal-reservoirs', String.raw`Unequal Reservoirs ($C_1=1, C_2=0.2$)`],
                ['absorbing', String.raw`Absorbing Walls ($C(0)=C(L)=0$)`],
                ['insulated', String.raw`Insulated Neumann Ends ($C_x=0$)`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setBcPreset(id)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  bcPreset === id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="pde2-tau" className="font-medium text-slate-700 dark:text-slate-200">
                Dimensionless Time <KatexInline tex="Dt/L^2" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={tau.toFixed(3)} />
              </span>
            </div>
            <input
              id="pde2-tau"
              type="range"
              min={0.002}
              max={0.35}
              step={0.004}
              value={tau}
              onChange={(e) => setTau(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function PdeCylindricalSphericalVisual() {
  const [mode, setMode] = useState<'dielectric-sphere' | 'bessel-mode'>('dielectric-sphere');
  const [epsR, setEpsR] = useState(4.5);
  const [besselIdx, setBesselIdx] = useState<0 | 1 | 2 | 3>(0);

  const w = 640;
  const h = 290;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const interiorRatio = 3 / (epsR + 2);
  const dipoleFactor = (epsR - 1) / (epsR + 2);

  const sphereLines = useMemo(() => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const R = 64;
    const streamlines: string[] = [];
    const ySeeds = [-108, -82, -56, -32, -12, 12, 32, 56, 82, 108];

    const fieldAt = (x: number, y: number): [number, number] => {
      const r2 = x * x + y * y;
      const r = Math.sqrt(r2);
      if (r < R) {
        return [interiorRatio, 0];
      }
      const r5 = Math.pow(r, 5);
      const R3 = R * R * R;
      const ex = 1 + dipoleFactor * R3 * ((2 * x * x - y * y) / r5);
      const ey = dipoleFactor * R3 * ((3 * x * y) / r5);
      return [ex, ey];
    };

    for (const y0 of ySeeds) {
      let x = -255;
      let y = y0;
      const pts: string[] = [`M ${(cx + x).toFixed(1)} ${(cy - y).toFixed(1)}`];
      const dt = 4.5;
      for (let step = 0; step < 125; step += 1) {
        const [ex1, ey1] = fieldAt(x, y);
        const norm1 = Math.hypot(ex1, ey1) || 1;
        const mx = x + 0.5 * dt * (ex1 / norm1);
        const my = y + 0.5 * dt * (ey1 / norm1);
        const [ex2, ey2] = fieldAt(mx, my);
        const norm2 = Math.hypot(ex2, ey2) || 1;
        x += dt * (ex2 / norm2);
        y += dt * (ey2 / norm2);
        pts.push(`L ${(cx + x).toFixed(1)} ${(cy - y).toFixed(1)}`);
        if (x > 255) break;
      }
      streamlines.push(pts.join(' '));
    }
    return { cx, cy, R, streamlines };
  }, [epsR, interiorRatio, dipoleFactor]);

  const besselSpecs = [
    { m: 0, n: 1, alpha: 2.4048, label: String.raw`J_0(\alpha_{01} r/R)` },
    { m: 0, n: 2, alpha: 5.5201, label: String.raw`J_0(\alpha_{02} r/R)` },
    { m: 1, n: 1, alpha: 3.8317, label: String.raw`J_1(\alpha_{11} r/R)` },
    { m: 2, n: 1, alpha: 5.1356, label: String.raw`J_2(\alpha_{21} r/R)` },
  ] as const;
  const activeBessel = besselSpecs[besselIdx];

  const besselPath = useMemo(() => {
    const pts: string[] = [];
    const steps = 140;
    for (let i = 0; i <= steps; i += 1) {
      const rNorm = i / steps;
      const val =
        activeBessel.m === 0
          ? evalJ0(activeBessel.alpha * rNorm)
          : evalBesselJ(activeBessel.m, activeBessel.alpha * rNorm);
      const px = padL + rNorm * plotW;
      const py = padT + ((1.15 - val) / 1.7) * plotH;
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [activeBessel, plotW, plotH]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Spherical Dielectric Harmonics &amp; Cylindrical Bessel Modes
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {mode === 'dielectric-sphere' ? (
              <KatexInline tex={`\\dfrac{E_{\\text{in}}}{E_0} = ${interiorRatio.toFixed(3)}`} />
            ) : (
              <KatexInline tex={`\\alpha_{${activeBessel.m}${activeBessel.n}} = ${activeBessel.alpha.toFixed(4)}`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'dielectric-sphere'
                ? String.raw`\mathbf{E}_{\text{in}} = \dfrac{3}{\varepsilon_r + 2}E_0\hat{z},\qquad V_{\text{out}}(r,\theta) = -E_0 r\cos\theta + \dfrac{\varepsilon_r - 1}{\varepsilon_r + 2}E_0\dfrac{a^3}{r^2}\cos\theta`
                : String.raw`R_{mn}(r) = J_${activeBessel.m}\!\left(\dfrac{\alpha_{${activeBessel.m}${activeBessel.n}}\,r}{R}\right),\qquad R_{mn}(R) = 0`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'dielectric-sphere' ? (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Dielectric sphere in a uniform external electric field showing uniform reduced interior field and exterior dipole distortion"
                className="h-auto w-full select-none"
              >
                <circle
                  cx={sphereLines.cx}
                  cy={sphereLines.cy}
                  r={sphereLines.R}
                  fill="rgba(59, 130, 246, 0.14)"
                  stroke="var(--diagram-blue)"
                  strokeWidth={2}
                />
                {sphereLines.streamlines.map((d, idx) => (
                  <path key={idx} d={d} fill="none" stroke="var(--diagram-blue)" strokeWidth={1.7} opacity={0.85} />
                ))}
                <text x={sphereLines.cx - 34} y={sphereLines.cy + sphereLines.R + 20} fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                  Dielectric r &lt; a
                </text>
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Cylindrical Bessel radial eigenmode J_m with zero boundary condition at r = R"
                className="h-auto w-full select-none"
              >
                <line
                  x1={padL}
                  y1={padT + (1.15 / 1.7) * plotH}
                  x2={w - padR}
                  y2={padT + (1.15 / 1.7) * plotH}
                  stroke="var(--diagram-faint)"
                  strokeWidth={1.2}
                />
                <path d={besselPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.7} />
                <circle cx={padL + plotW} cy={padT + (1.15 / 1.7) * plotH} r={4.5} fill="var(--diagram-rose)" />
                <text x={padL} y={h - 14} fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600}>
                  r = 0
                </text>
                <text x={padL + plotW - 28} y={h - 14} fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600}>
                  r = R
                </text>
              </svg>
            )}
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'dielectric-sphere' ? (
                <>
                  Interior field stays uniform and reduced by <KatexInline tex="\dfrac{3}{\varepsilon_r + 2}" /> as{' '}
                  <KatexInline tex="\varepsilon_r" /> increases
                </>
              ) : (
                <>
                  Radial Bessel eigenmode <KatexInline tex={activeBessel.label} /> vanishing at <KatexInline tex="r = R" />
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('dielectric-sphere')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'dielectric-sphere'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Spherical Dielectric ($\ell = 1$)`} />
            </button>
            <button
              type="button"
              onClick={() => setMode('bessel-mode')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'bessel-mode'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Cylindrical Bessel Mode $J_m$`} />
            </button>
          </div>

          {mode === 'dielectric-sphere' ? (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="pde3-eps" className="font-medium text-slate-700 dark:text-slate-200">
                  Permittivity <KatexInline tex="\varepsilon_r" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={`\\varepsilon_r = ${epsR.toFixed(1)}`} />
                </span>
              </div>
              <input
                id="pde3-eps"
                type="range"
                min={1}
                max={12}
                step={0.5}
                value={epsR}
                onChange={(e) => setEpsR(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-1.5">
              {besselSpecs.map((spec, idx) => (
                <button
                  key={spec.label}
                  type="button"
                  onClick={() => setBesselIdx(idx as 0 | 1 | 2 | 3)}
                  className={`rounded-lg border px-2 py-1.5 text-center text-xs font-semibold transition-colors cursor-pointer ${
                    besselIdx === idx
                      ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <KatexInline tex={`(m,n)=(${spec.m},${spec.n})`} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PdeGreensTransformsVisual() {
  const [mode, setMode] = useState<'fourier-kernel' | 'greens-1d'>('fourier-kernel');
  const [dtVal, setDtVal] = useState(0.12);
  const [xiVal, setXiVal] = useState(0.35);

  const w = 640;
  const h = 290;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const { primaryPath, secondaryPath, peakX, peakY } = useMemo(() => {
    if (mode === 'fourier-kernel') {
      const xMin = -2.4;
      const xMax = 2.4;
      const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
      const mapY = (y: number) => padT + ((1.55 - y) / 1.7) * plotH;
      const gPts: string[] = [];
      const erfPts: string[] = [];
      const steps = 160;
      const denom = Math.sqrt(4 * Math.PI * dtVal);
      const scale = 2 * Math.sqrt(dtVal);
      for (let i = 0; i <= steps; i += 1) {
        const x = xMin + ((xMax - xMin) * i) / steps;
        const gVal = Math.exp(-(x * x) / (4 * dtVal)) / denom;
        const cmd = i === 0 ? 'M' : 'L';
        gPts.push(`${cmd} ${mapX(x).toFixed(1)} ${mapY(Math.min(1.5, gVal)).toFixed(1)}`);
        if (x >= 0) {
          const cVal = erfApprox(x / scale);
          erfPts.push(`${erfPts.length === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(cVal).toFixed(1)}`);
        }
      }
      return {
        primaryPath: gPts.join(' '),
        secondaryPath: erfPts.join(' '),
        peakX: mapX(0),
        peakY: mapY(Math.min(1.5, 1 / denom)),
      };
    }

    const mapX = (x: number) => padL + x * plotW;
    const mapY = (y: number) => padT + ((0.32 - y) / 0.36) * plotH;
    const gPeak = xiVal * (1 - xiVal);
    const leftPts = `M ${mapX(0).toFixed(1)} ${mapY(0).toFixed(1)} L ${mapX(xiVal).toFixed(1)} ${mapY(gPeak).toFixed(1)} L ${mapX(1).toFixed(1)} ${mapY(0).toFixed(1)}`;
    return {
      primaryPath: leftPts,
      secondaryPath: '',
      peakX: mapX(xiVal),
      peakY: mapY(gPeak),
    };
  }, [mode, dtVal, xiVal, plotW, plotH]);

  const sigma = Math.sqrt(2 * dtVal);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Diffusion Kernels &amp; Boundary Green&apos;s Functions
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {mode === 'fourier-kernel' ? (
              <KatexInline tex={`\\sigma = \\sqrt{2Dt} = ${sigma.toFixed(3)}`} />
            ) : (
              <KatexInline tex={`G(\\xi,\\xi) = \\xi(1-\\xi) = ${(xiVal * (1 - xiVal)).toFixed(3)}`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'fourier-kernel'
                ? String.raw`G(x,t) = \dfrac{1}{\sqrt{4\pi Dt}}\exp\!\left(-\dfrac{x^2}{4Dt}\right),\qquad C_{\text{Cottrell}}(x,t) = C_{\text{bulk}}\operatorname{erf}\!\left(\dfrac{x}{2\sqrt{Dt}}\right)`
                : String.raw`G(x,\xi) = \dfrac{x_<(L - x_>)}{L},\qquad \left.\dfrac{\partial G}{\partial x}\right|_{x=\xi^+} - \left.\dfrac{\partial G}{\partial x}\right|_{x=\xi^-} = -\xi - (1-\xi) = -1`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Gaussian diffusion kernel with Cottrell error function or 1D Sturm-Liouville Green's function kink"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="pde4-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              {mode === 'fourier-kernel' ? (
                <>
                  <line x1={padL} y1={padT + (1.55 / 1.7) * plotH} x2={w - padR} y2={padT + (1.55 / 1.7) * plotH} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={padL + 0.5 * plotW} y1={padT} x2={padL + 0.5 * plotW} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <g clipPath="url(#pde4-clip)">
                    <path d={primaryPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.7} />
                    <path d={secondaryPath} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.3} strokeDasharray="6 4" />
                  </g>
                </>
              ) : (
                <>
                  <line x1={padL} y1={padT + (0.32 / 0.36) * plotH} x2={w - padR} y2={padT + (0.32 / 0.36) * plotH} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={peakX} y1={padT} x2={peakX} y2={padT + (0.32 / 0.36) * plotH} stroke="var(--diagram-amber)" strokeWidth={1.3} strokeDasharray="4 4" />
                  <path d={primaryPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.7} />
                  <circle cx={peakX} cy={peakY} r={5} fill="var(--diagram-rose)" />
                </>
              )}
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'fourier-kernel' ? (
                <>
                  Gaussian kernel <KatexInline tex="G(x,t)" /> (blue) and semi-infinite Cottrell profile{' '}
                  <KatexInline tex="\operatorname{erf}(x/\sqrt{4Dt})" /> (dashed emerald, <KatexInline tex="x \ge 0" />)
                </>
              ) : (
                <>
                  Piecewise linear Green&apos;s function <KatexInline tex="G(x,\xi)" /> with unit slope jump{' '}
                  <KatexInline tex="-1" /> at <KatexInline tex={`\\xi = ${xiVal.toFixed(2)}`} />
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('fourier-kernel')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'fourier-kernel'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Gaussian Kernel & Cottrell $\operatorname{erf}$`} />
            </button>
            <button
              type="button"
              onClick={() => setMode('greens-1d')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'greens-1d'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`1D Dirichlet Green's Kink $G(x,\xi)$`} />
            </button>
          </div>

          {mode === 'fourier-kernel' ? (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="pde4-dt" className="font-medium text-slate-700 dark:text-slate-200">
                  Diffusive Variance <KatexInline tex="Dt" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={dtVal.toFixed(2)} />
                </span>
              </div>
              <input
                id="pde4-dt"
                type="range"
                min={0.04}
                max={0.75}
                step={0.02}
                value={dtVal}
                onChange={(e) => setDtVal(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="pde4-xi" className="font-medium text-slate-700 dark:text-slate-200">
                  Source Position <KatexInline tex="\xi / L" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={xiVal.toFixed(2)} />
                </span>
              </div>
              <input
                id="pde4-xi"
                type="range"
                min={0.12}
                max={0.88}
                step={0.02}
                value={xiVal}
                onChange={(e) => setXiVal(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


export default function Ch14Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'pde-characteristics-wave':
      return <PdeCharacteristicsWaveVisual />;
    case 'pde-diffusion-cartesian':
      return <PdeDiffusionCartesianVisual />;
    case 'pde-cylindrical-spherical':
      return <PdeCylindricalSphericalVisual />;
    case 'pde-greens-transforms':
      return <PdeGreensTransformsVisual />;
    default:
      return null;
  }
}
