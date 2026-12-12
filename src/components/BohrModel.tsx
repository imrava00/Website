import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { ChemicalElement } from '../data/elements';

interface BohrModelProps {
  element: ChemicalElement;
}

export function BohrModel({ element }: BohrModelProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [angleOffset, setAngleOffset] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isPlaying || prefersReduced) return;

    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setAngleOffset((prev) => (prev + dt * 18) % 360);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying]);

  const shellCount = element.shells.length;
  const maxRadius = 114;
  const minRadius = 30;
  const step = shellCount > 1 ? (maxRadius - minRadius) / (shellCount - 1) : 0;

  return (
    <div className="flex flex-col items-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4">
      <div className="flex w-full items-center justify-between gap-2 pb-2">
        <div>
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Bohr Electron Shell Model</p>
          <p className="font-latex text-xs text-slate-600 dark:text-slate-400 tabular-nums">
            {element.shells.join(' · ')} ({element.number}{' '}
            <span className="font-latex-math">e</span>
            <sup className="text-[0.75em]">−</sup>)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsPlaying((v) => !v)}
          aria-label={isPlaying ? 'Pause orbital rotation' : 'Resume orbital rotation'}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              Pause
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              Animate
            </>
          )}
        </button>
      </div>

      <svg
        viewBox="0 0 260 260"
        role="img"
        aria-label={`Bohr atomic shell diagram for ${element.name} showing ${element.shells.join(', ')} electrons across ${shellCount} shells`}
        className="h-56 w-56 sm:h-60 sm:w-60"
      >
        {/* Concentric electron shells */}
        {element.shells.map((electronCount, shellIdx) => {
          const radius = shellCount === 1 ? 56 : minRadius + shellIdx * step;
          const direction = shellIdx % 2 === 0 ? 1 : -1;
          const speedFactor = 1 / (1 + shellIdx * 0.28);
          const shellRotation = angleOffset * direction * speedFactor;
          const isValence = shellIdx === shellCount - 1;

          return (
            <g key={`shell-${shellIdx}`}>
              <circle
                cx={130}
                cy={130}
                r={radius}
                fill="none"
                stroke={isValence ? 'var(--diagram-blue)' : 'var(--diagram-border)'}
                strokeOpacity={isValence ? 0.55 : 0.9}
                strokeWidth={isValence ? 1.5 : 1}
                strokeDasharray={isValence ? undefined : '3 3'}
              />
              {Array.from({ length: electronCount }).map((_, eIdx) => {
                const thetaDeg = (360 / electronCount) * eIdx + shellRotation;
                const thetaRad = (thetaDeg * Math.PI) / 180;
                const cx = 130 + radius * Math.cos(thetaRad);
                const cy = 130 + radius * Math.sin(thetaRad);
                return (
                  <circle
                    key={`e-${shellIdx}-${eIdx}`}
                    cx={cx}
                    cy={cy}
                    r={isValence ? 4 : 3}
                    fill={isValence ? 'var(--diagram-blue)' : 'var(--diagram-muted)'}
                    stroke="var(--diagram-surface-alt)"
                    strokeWidth={1}
                  />
                );
              })}
            </g>
          );
        })}

        {/* Nucleus */}
        <circle cx={130} cy={130} r={18} fill="#0F172A" stroke="var(--diagram-border)" strokeWidth={1.2} />
        <text
          x={130}
          y={127}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#FFFFFF"
          fontSize="13"
          fontWeight="600"
          fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
        >
          {element.symbol}
        </text>
        <text
          x={130}
          y={139}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#CBD5E1"
          fontSize="8.5"
          fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
        >
          Z = {element.number}
        </text>
      </svg>
    </div>
  );
}
