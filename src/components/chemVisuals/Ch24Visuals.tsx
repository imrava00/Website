import { useState } from 'react';
import type { ChemistryVisualId } from '../../types/chemistryLectures';
import { KatexInline, KatexProse } from '../KatexInline';

/* -------------------------------------------------------------------------- */
/* Shared Helpers                                                             */
/* -------------------------------------------------------------------------- */

function SvgKatex({
  x,
  y,
  width,
  height = 24,
  tex,
  align = 'center',
  colorClass = 'text-slate-900 dark:text-slate-100',
  sizeClass = 'text-[10.5px]',
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  tex: string;
  align?: 'left' | 'center' | 'right';
  colorClass?: string;
  sizeClass?: string;
}) {
  const justify =
    align === 'left' ? 'justify-start' : align === 'right' ? 'justify-end' : 'justify-center';
  return (
    <foreignObject x={x} y={y} width={width} height={height} className="pointer-events-none overflow-visible">
      <div
        className={`flex h-full w-full items-center ${justify} whitespace-nowrap leading-none ${sizeClass} ${colorClass}`}
      >
        <KatexInline tex={tex} className="[&_.katex]:text-[1em]" />
      </div>
    </foreignObject>
  );
}

function ElectronArrows({
  x,
  y,
  count,
  color = 'var(--diagram-blue)',
}: {
  x: number;
  y: number;
  count: number;
  color?: string;
}) {
  if (count <= 0) return null;
  if (count === 1) {
    return (
      <g>
        <line x1={x} y1={y + 7} x2={x} y2={y - 9} stroke={color} strokeWidth={1.7} strokeLinecap="round" />
        <polyline
          points={`${x - 3},${y - 4.5} ${x},${y - 9} ${x + 3},${y - 4.5}`}
          fill="none"
          stroke={color}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    );
  }
  return (
    <g>
      <line x1={x - 3.5} y1={y + 7} x2={x - 3.5} y2={y - 9} stroke={color} strokeWidth={1.6} strokeLinecap="round" />
      <polyline
        points={`${x - 6.2},${y - 4.8} ${x - 3.5},${y - 9} ${x - 0.8},${y - 4.8}`}
        fill="none"
        stroke={color}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1={x + 3.5} y1={y - 9} x2={x + 3.5} y2={y + 7} stroke={color} strokeWidth={1.6} strokeLinecap="round" />
      <polyline
        points={`${x + 0.8},${y + 2.8} ${x + 3.5},${y + 7} ${x + 6.2},${y + 2.8}`}
        fill="none"
        stroke={color}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* Chapter 24.2: Optical Isomers (Enantiomers) & Delta / Lambda Chirality     */
/* -------------------------------------------------------------------------- */

type OpticalCaseKey = 'tris-en' | 'cis-bis' | 'trans-bis';
type OpticalViewMode = 'octahedral' | 'propeller';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

type OctVertexKey = 'T' | 'B' | 'FR' | 'FL' | 'BR' | 'BL';

const S45 = Math.SQRT1_2;
const OCT_VERTICES: Record<OctVertexKey, Vec3> = {
  T: { x: 0, y: 0, z: 1 },
  B: { x: 0, y: 0, z: -1 },
  FR: { x: S45, y: S45, z: 0 },
  FL: { x: -S45, y: S45, z: 0 },
  BR: { x: S45, y: -S45, z: 0 },
  BL: { x: -S45, y: -S45, z: 0 },
};

function rotateZ3(v: Vec3, deg: number): Vec3 {
  const rad = (deg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return {
    x: v.x * c - v.y * s,
    y: v.x * s + v.y * c,
    z: v.z,
  };
}

function projectOct(v: Vec3, cx: number, cy: number, scale: number) {
  return {
    x: cx + scale * (v.x - 0.3 * v.y),
    y: cy + scale * (-v.z + 0.24 * v.y),
    depth: v.y,
  };
}

function curvedChelatePath(
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  cx: number,
  cy: number,
  bulge = 28
) {
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const dx = mx - cx;
  const dy = my - cy;
  const len = Math.hypot(dx, dy) || 1;
  const qx = mx + (dx / len) * bulge;
  const qy = my + (dy / len) * bulge;
  return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
}

interface ChelateRingSpec {
  from: OctVertexKey;
  to: OctVertexKey;
  color: string;
  label: string;
}

interface OpticalCaseSpec {
  key: OpticalCaseKey;
  formulaTex: string;
  pointGroupTex: string;
  chiral: boolean;
  symmetryTestTex: string;
  opticalRotationTex: string;
  leftTitleTex: string;
  rightTitleTex: string;
  leftCl: OctVertexKey[];
  rightCl: OctVertexKey[];
  leftRings: ChelateRingSpec[];
  rightRings: ChelateRingSpec[];
  alignRotDeg: number;
  noteTex: string;
}

const OPTICAL_CASES: OpticalCaseSpec[] = [
  {
    key: 'tris-en',
    formulaTex: String.raw`\ce{[Co(en)3]^{3+}}`,
    pointGroupTex: String.raw`D_3`,
    chiral: true,
    symmetryTestTex: String.raw`\text{No }\sigma,\;\text{no }i,\;\text{no }S_n\;\text{(has }C_3, 3C_2\text{)}`,
    opticalRotationTex: String.raw`+[\alpha]_D\;\text{vs.}\;-[\alpha]_D\;\text{(optically active)}`,
    leftTitleTex: String.raw`\Delta\text{-}\ce{[Co(en)3]^{3+}}\;\text{(clockwise)}`,
    rightTitleTex: String.raw`\Lambda\text{-}\ce{[Co(en)3]^{3+}}\;\text{(counterclockwise)}`,
    leftCl: [],
    rightCl: [],
    leftRings: [
      { from: 'T', to: 'FR', color: 'var(--diagram-blue)', label: 'en' },
      { from: 'FL', to: 'B', color: 'var(--diagram-emerald)', label: 'en' },
      { from: 'BL', to: 'BR', color: 'var(--diagram-amber)', label: 'en' },
    ],
    rightRings: [
      { from: 'T', to: 'FL', color: 'var(--diagram-blue)', label: 'en' },
      { from: 'FR', to: 'B', color: 'var(--diagram-emerald)', label: 'en' },
      { from: 'BR', to: 'BL', color: 'var(--diagram-amber)', label: 'en' },
    ],
    alignRotDeg: -90,
    noteTex: String.raw`Three bidentate $\mathrm{en}$ rings twist around $\ce{Co^{3+}}$ like a three-bladed propeller. Reflecting $\Delta$ across $\sigma$ reverses the twist to $\Lambda$; no $3\mathrm{D}$ rotation can superimpose them.`,
  },
  {
    key: 'cis-bis',
    formulaTex: String.raw`\mathit{cis}\text{-}\ce{[Co(en)2Cl2]+}`,
    pointGroupTex: String.raw`C_2`,
    chiral: true,
    symmetryTestTex: String.raw`\text{No }\sigma,\;\text{no }i,\;\text{no }S_n\;\text{(has }C_2\text{)}`,
    opticalRotationTex: String.raw`+[\alpha]_D\;\text{vs.}\;-[\alpha]_D\;\text{(chiral pair)}`,
    leftTitleTex: String.raw`\Delta\text{-}\mathit{cis}\text{-}\ce{[Co(en)2Cl2]+}`,
    rightTitleTex: String.raw`\Lambda\text{-}\mathit{cis}\text{-}\ce{[Co(en)2Cl2]+}`,
    leftCl: ['T', 'FR'],
    rightCl: ['T', 'FL'],
    leftRings: [
      { from: 'FL', to: 'B', color: 'var(--diagram-blue)', label: 'en' },
      { from: 'BL', to: 'BR', color: 'var(--diagram-amber)', label: 'en' },
    ],
    rightRings: [
      { from: 'FR', to: 'B', color: 'var(--diagram-blue)', label: 'en' },
      { from: 'BR', to: 'BL', color: 'var(--diagram-amber)', label: 'en' },
    ],
    alignRotDeg: -90,
    noteTex: String.raw`Rotating the $\Lambda$ mirror image by $90^\circ$ aligns both green $\ce{Cl-}$ ligands onto $\Delta$, yet the two $\mathrm{en}$ rings cross onto different octahedral edges, proving non-superimposability.`,
  },
  {
    key: 'trans-bis',
    formulaTex: String.raw`\mathit{trans}\text{-}\ce{[Co(en)2Cl2]+}`,
    pointGroupTex: String.raw`D_{2h}`,
    chiral: false,
    symmetryTestTex: String.raw`\text{Has }\sigma_h,\;\sigma_v,\;\text{and inversion }i`,
    opticalRotationTex: String.raw`[\alpha]_D = 0^\circ\;\text{(achiral, superimposable)}`,
    leftTitleTex: String.raw`\mathit{trans}\text{-}\ce{[Co(en)2Cl2]+}\;\text{(original)}`,
    rightTitleTex: String.raw`\mathit{trans}\text{-}\ce{[Co(en)2Cl2]+}\;\text{(identical mirror)}`,
    leftCl: ['T', 'B'],
    rightCl: ['T', 'B'],
    leftRings: [
      { from: 'FL', to: 'BL', color: 'var(--diagram-blue)', label: 'en' },
      { from: 'FR', to: 'BR', color: 'var(--diagram-amber)', label: 'en' },
    ],
    rightRings: [
      { from: 'FR', to: 'BR', color: 'var(--diagram-blue)', label: 'en' },
      { from: 'FL', to: 'BL', color: 'var(--diagram-amber)', label: 'en' },
    ],
    alignRotDeg: 180,
    noteTex: String.raw`Both $\ce{Cl-}$ ligands sit $180^\circ$ apart with coplanar equatorial $\mathrm{en}$ rings. Rotating the mirror image by $180^\circ$ around $z$ superimposes every atom identically (achiral control).`,
  },
];

function OctahedralComplexGroup({
  cx,
  cy,
  scale,
  clKeys,
  rings,
  rotDeg,
  opacity = 1,
  dashedOverlay = false,
  showSymmetryPlane = false,
}: {
  cx: number;
  cy: number;
  scale: number;
  clKeys: OctVertexKey[];
  rings: ChelateRingSpec[];
  rotDeg: number;
  opacity?: number;
  dashedOverlay?: boolean;
  showSymmetryPlane?: boolean;
}) {
  const projected: Record<OctVertexKey, { x: number; y: number; depth: number }> = {
    T: projectOct(rotateZ3(OCT_VERTICES.T, rotDeg), cx, cy, scale),
    B: projectOct(rotateZ3(OCT_VERTICES.B, rotDeg), cx, cy, scale),
    FR: projectOct(rotateZ3(OCT_VERTICES.FR, rotDeg), cx, cy, scale),
    FL: projectOct(rotateZ3(OCT_VERTICES.FL, rotDeg), cx, cy, scale),
    BR: projectOct(rotateZ3(OCT_VERTICES.BR, rotDeg), cx, cy, scale),
    BL: projectOct(rotateZ3(OCT_VERTICES.BL, rotDeg), cx, cy, scale),
  };

  const vertexKeys: OctVertexKey[] = ['T', 'B', 'FR', 'FL', 'BR', 'BL'];
  const backKeys = vertexKeys.filter((k) => projected[k].depth < 0);
  const frontKeys = vertexKeys.filter((k) => projected[k].depth >= 0);

  return (
    <g opacity={opacity}>
      {/* Equatorial reference plane */}
      <polygon
        points={`${projected.FR.x},${projected.FR.y} ${projected.BR.x},${projected.BR.y} ${projected.BL.x},${projected.BL.y} ${projected.FL.x},${projected.FL.y}`}
        fill={showSymmetryPlane ? 'var(--diagram-emerald)' : 'var(--diagram-blue)'}
        fillOpacity={showSymmetryPlane ? 0.14 : 0.06}
        stroke={showSymmetryPlane ? 'var(--diagram-emerald)' : 'var(--diagram-grid)'}
        strokeWidth={showSymmetryPlane ? 1.4 : 1}
        strokeDasharray={showSymmetryPlane ? '4 2.5' : '3 3'}
      />

      {/* Back bonds */}
      {backKeys.map((k) => (
        <line
          key={`bond-b-${k}`}
          x1={cx}
          y1={cy}
          x2={projected[k].x}
          y2={projected[k].y}
          stroke="var(--diagram-muted)"
          strokeWidth={1.8}
          strokeDasharray={dashedOverlay ? '4 2.5' : undefined}
        />
      ))}

      {/* Chelate bridges */}
      {rings.map((ring, idx) => (
        <path
          key={`ring-${idx}`}
          d={curvedChelatePath(projected[ring.from], projected[ring.to], cx, cy, 30)}
          fill="none"
          stroke={ring.color}
          strokeWidth={dashedOverlay ? 3.2 : 4}
          strokeLinecap="round"
          strokeDasharray={dashedOverlay ? '6 4' : undefined}
        />
      ))}

      {/* Front bonds */}
      {frontKeys.map((k) => (
        <line
          key={`bond-f-${k}`}
          x1={cx}
          y1={cy}
          x2={projected[k].x}
          y2={projected[k].y}
          stroke="var(--diagram-ink-soft)"
          strokeWidth={2.4}
          strokeDasharray={dashedOverlay ? '4 2.5' : undefined}
        />
      ))}

      {/* Back donor atoms */}
      {backKeys.map((k) => {
        const isCl = clKeys.includes(k);
        return (
          <g key={`atom-b-${k}`}>
            <circle
              cx={projected[k].x}
              cy={projected[k].y}
              r={isCl ? 10 : 8}
              fill={isCl ? '#16a34a' : 'var(--diagram-blue)'}
              fillOpacity={0.82}
              stroke="var(--diagram-surface)"
              strokeWidth={1.5}
            />
            <SvgKatex
              x={projected[k].x - 12}
              y={projected[k].y - 8}
              width={24}
              height={16}
              tex={isCl ? String.raw`\mathrm{Cl}` : String.raw`\mathrm{N}`}
              sizeClass="text-[8.5px]"
              colorClass="text-white"
            />
          </g>
        );
      })}

      {/* Center Co ion */}
      <circle cx={cx} cy={cy} r={13} fill="var(--diagram-ink)" stroke="var(--diagram-surface)" strokeWidth={2} />
      <SvgKatex
        x={cx - 14}
        y={cy - 9}
        width={28}
        height={18}
        tex={String.raw`\mathrm{Co}`}
        sizeClass="text-[9.5px]"
        colorClass="text-white dark:text-slate-950"
      />

      {/* Front donor atoms */}
      {frontKeys.map((k) => {
        const isCl = clKeys.includes(k);
        return (
          <g key={`atom-f-${k}`}>
            <circle
              cx={projected[k].x}
              cy={projected[k].y}
              r={isCl ? 11 : 8.5}
              fill={isCl ? '#16a34a' : 'var(--diagram-blue)'}
              stroke="var(--diagram-surface)"
              strokeWidth={1.6}
            />
            <SvgKatex
              x={projected[k].x - 12}
              y={projected[k].y - 8}
              width={24}
              height={16}
              tex={isCl ? String.raw`\mathrm{Cl}` : String.raw`\mathrm{N}`}
              sizeClass="text-[8.5px]"
              colorClass="text-white"
            />
          </g>
        );
      })}
    </g>
  );
}

function PropellerC3Group({
  cx,
  cy,
  handedness,
  rotDeg,
  opacity = 1,
  dashedOverlay = false,
}: {
  cx: number;
  cy: number;
  handedness: 'delta' | 'lambda';
  rotDeg: number;
  opacity?: number;
  dashedOverlay?: boolean;
}) {
  const rFront = 46;
  const rRear = 46;
  const frontAngles = [-90, 30, 150].map((a) => a + rotDeg);
  const rearAngles = [-30, 90, 210].map((a) => a + rotDeg);

  const fPts = frontAngles.map((a) => polarToCartesian(cx, cy, rFront, a));
  const rPts = rearAngles.map((a) => polarToCartesian(cx, cy, rRear, a));

  // Delta: front -> rear clockwise (+60 deg): f0->r0, f1->r1, f2->r2
  // Lambda: front -> rear counterclockwise (-60 deg): f0->r2, f1->r0, f2->r1
  const bridgePairs =
    handedness === 'delta'
      ? [
          { f: fPts[0], r: rPts[0], color: 'var(--diagram-blue)' },
          { f: fPts[1], r: rPts[1], color: 'var(--diagram-emerald)' },
          { f: fPts[2], r: rPts[2], color: 'var(--diagram-amber)' },
        ]
      : [
          { f: fPts[0], r: rPts[2], color: 'var(--diagram-blue)' },
          { f: fPts[2], r: rPts[1], color: 'var(--diagram-emerald)' },
          { f: fPts[1], r: rPts[0], color: 'var(--diagram-amber)' },
        ];

  return (
    <g opacity={opacity}>
      {/* Rear staggered triangle (dashed) */}
      <polygon
        points={rPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
        fill="none"
        stroke="var(--diagram-muted)"
        strokeWidth={1.3}
        strokeDasharray="4 3"
      />

      {/* Curved chelate blades */}
      {bridgePairs.map((b, idx) => (
        <path
          key={idx}
          d={curvedChelatePath(b.f, b.r, cx, cy, 24)}
          fill="none"
          stroke={b.color}
          strokeWidth={4.2}
          strokeLinecap="round"
          strokeDasharray={dashedOverlay ? '6 4' : undefined}
        />
      ))}

      {/* Front triangle (solid) */}
      <polygon
        points={fPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
        fill="var(--diagram-blue)"
        fillOpacity={0.08}
        stroke="var(--diagram-ink-soft)"
        strokeWidth={1.8}
      />

      {/* Rear N atoms */}
      {rPts.map((p, i) => (
        <circle
          key={`r-${i}`}
          cx={p.x}
          cy={p.y}
          r={6.5}
          fill="var(--diagram-surface)"
          stroke="var(--diagram-muted)"
          strokeWidth={1.8}
        />
      ))}

      {/* Center Co */}
      <circle cx={cx} cy={cy} r={12} fill="var(--diagram-ink)" stroke="var(--diagram-surface)" strokeWidth={1.8} />
      <SvgKatex
        x={cx - 14}
        y={cy - 9}
        width={28}
        height={18}
        tex={String.raw`\mathrm{Co}`}
        sizeClass="text-[9px]"
        colorClass="text-white dark:text-slate-950"
      />

      {/* Front N atoms */}
      {fPts.map((p, i) => (
        <g key={`f-${i}`}>
          <circle cx={p.x} cy={p.y} r={8} fill="var(--diagram-blue)" stroke="var(--diagram-surface)" strokeWidth={1.6} />
          <SvgKatex
            x={p.x - 10}
            y={p.y - 7}
            width={20}
            height={14}
            tex={String.raw`\mathrm{N}`}
            sizeClass="text-[8px]"
            colorClass="text-white"
          />
        </g>
      ))}
    </g>
  );
}

function OpticalIsomersVisual() {
  const [caseKey, setCaseKey] = useState<OpticalCaseKey>('tris-en');
  const [viewMode, setViewMode] = useState<OpticalViewMode>('octahedral');
  const [overlayPct, setOverlayPct] = useState<number>(0);

  const activeCase = OPTICAL_CASES.find((c) => c.key === caseKey) ?? OPTICAL_CASES[0];
  const canPropeller = caseKey === 'tris-en';
  const effectiveView: OpticalViewMode = canPropeller ? viewMode : 'octahedral';

  const t = overlayPct / 100;
  const leftCx = 148;
  const rightBaseCx = 412;
  const rightCx = rightBaseCx - t * (rightBaseCx - leftCx);
  const rightRot = effectiveView === 'propeller' ? 0 : t * activeCase.alignRotDeg;
  const cy = 128;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
            Interactive Optical Isomers &amp; Mirror-Plane Superimposition Test
          </span>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Compare chiral <KatexInline tex={String.raw`\Delta/\Lambda`} /> enantiomers against an achiral{' '}
            <KatexInline tex={String.raw`\mathit{trans}`} /> control, then slide the mirror image over the original to test superimposability.
          </p>
        </div>

        {canPropeller && (
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 text-xs dark:border-slate-700 dark:bg-slate-800/80">
            <button
              type="button"
              onClick={() => setViewMode('octahedral')}
              className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition ${
                effectiveView === 'octahedral'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <KatexInline tex={String.raw`3\mathrm{D}`} /> Octahedron
            </button>
            <button
              type="button"
              onClick={() => setViewMode('propeller')}
              className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition ${
                effectiveView === 'propeller'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Down <KatexInline tex={String.raw`C_3`} /> Propeller
            </button>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 text-xs">
          {OPTICAL_CASES.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setCaseKey(item.key);
                setOverlayPct(0);
              }}
              className={`cursor-pointer rounded-lg border px-2.5 py-1.5 font-medium transition ${
                caseKey === item.key
                  ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <KatexInline tex={item.formulaTex} />{' '}
              <span className="text-[11px] opacity-75">({item.chiral ? 'Chiral' : 'Achiral'})</span>
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs tabular-nums text-slate-700 dark:text-slate-300">
          <span>Superimpose &amp; Rotate:</span>
          <input
            type="range"
            min={0}
            max={100}
            step={2}
            value={overlayPct}
            onChange={(e) => setOverlayPct(Number(e.target.value))}
            aria-label="Slide and rotate mirror image onto original complex"
            className="w-28 cursor-pointer accent-blue-700 dark:accent-blue-400"
          />
          <span className="w-10 font-semibold text-slate-900 dark:text-slate-100">
            <KatexInline tex={String.raw`${overlayPct}\%`} />
          </span>
        </label>
      </div>

      <div className="mt-3 rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 560 242"
          role="img"
          aria-label="Mirror plane comparison of optical isomers and superimposition test"
          className="h-auto w-full select-none"
        >
          {/* Mirror plane */}
          <line
            x1={280}
            y1={24}
            x2={280}
            y2={216}
            stroke="var(--diagram-muted)"
            strokeWidth={1.6}
            strokeDasharray="6 4"
            opacity={1 - 0.65 * t}
          />
          <rect
            x={252}
            y={10}
            width={56}
            height={20}
            rx={4}
            fill="var(--diagram-surface)"
            stroke="var(--diagram-border)"
            strokeWidth={1}
            opacity={1 - 0.65 * t}
          />
          <g opacity={1 - 0.65 * t}>
            <SvgKatex
              x={252}
              y={10}
              width={56}
              height={20}
              tex={String.raw`\text{Mirror }\sigma`}
              sizeClass="text-[9.5px]"
              colorClass="text-slate-600 dark:text-slate-300"
            />
          </g>

          {/* Left title */}
          <SvgKatex
            x={24}
            y={8}
            width={248}
            height={22}
            tex={activeCase.leftTitleTex}
            sizeClass="text-[10.5px]"
            colorClass="text-slate-900 dark:text-slate-100"
          />

          {/* Right title */}
          <g opacity={1 - 0.75 * t}>
            <SvgKatex
              x={288}
              y={8}
              width={248}
              height={22}
              tex={activeCase.rightTitleTex}
              sizeClass="text-[10.5px]"
              colorClass="text-slate-900 dark:text-slate-100"
            />
          </g>

          {/* Complexes */}
          {effectiveView === 'propeller' ? (
            <>
              <PropellerC3Group cx={leftCx} cy={cy} handedness="delta" rotDeg={0} />
              <PropellerC3Group
                cx={rightCx}
                cy={cy}
                handedness="lambda"
                rotDeg={rightRot}
                opacity={t > 0.15 ? 0.76 : 1}
                dashedOverlay={t > 0.2}
              />
            </>
          ) : (
            <>
              <OctahedralComplexGroup
                cx={leftCx}
                cy={cy}
                scale={64}
                clKeys={activeCase.leftCl}
                rings={activeCase.leftRings}
                rotDeg={0}
                showSymmetryPlane={!activeCase.chiral}
              />
              <OctahedralComplexGroup
                cx={rightCx}
                cy={cy}
                scale={64}
                clKeys={activeCase.rightCl}
                rings={activeCase.rightRings}
                rotDeg={rightRot}
                opacity={t > 0.15 ? 0.74 : 1}
                dashedOverlay={t > 0.2}
                showSymmetryPlane={!activeCase.chiral && t < 0.2}
              />
            </>
          )}

          {/* Overlay verdict banner when superimposed */}
          {overlayPct >= 88 && (
            <g>
              <rect
                x={278}
                y={82}
                width={254}
                height={88}
                rx={8}
                fill="var(--diagram-surface)"
                stroke={activeCase.chiral ? 'var(--diagram-rose)' : 'var(--diagram-emerald)'}
                strokeWidth={1.6}
              />
              <SvgKatex
                x={286}
                y={90}
                width={238}
                height={22}
                tex={
                  activeCase.chiral
                    ? String.raw`\text{Result: Non-superimposable (Chiral)}`
                    : String.raw`\text{Result: Exact Match (Achiral)}`
                }
                sizeClass="text-[11px] font-semibold"
                colorClass={
                  activeCase.chiral
                    ? 'text-rose-700 dark:text-rose-400'
                    : 'text-emerald-700 dark:text-emerald-400'
                }
              />
              <SvgKatex
                x={286}
                y={116}
                width={238}
                height={20}
                tex={
                  activeCase.chiral
                    ? String.raw`\text{Dashed }\Lambda\text{ chelate bridges cross }\Delta`
                    : String.raw`180^\circ\text{ rotation aligns every ligand}`
                }
                sizeClass="text-[9.8px]"
                colorClass="text-slate-600 dark:text-slate-300"
              />
              <SvgKatex
                x={286}
                y={138}
                width={238}
                height={20}
                tex={
                  activeCase.chiral
                    ? String.raw`\Delta \neq \Lambda \implies \text{enantiomeric pair}`
                    : String.raw`\text{Mirror image} \equiv \text{original complex}`
                }
                sizeClass="text-[10px]"
                colorClass="text-slate-700 dark:text-slate-200"
              />
            </g>
          )}

          {/* Legend at bottom */}
          <circle cx={42} cy={228} r={5} fill="var(--diagram-blue)" />
          <SvgKatex
            x={52}
            y={220}
            width={118}
            height={16}
            align="left"
            tex={String.raw`\ce{N}\text{ donor (}\mathrm{en}\text{)}`}
            sizeClass="text-[9.5px]"
            colorClass="text-slate-600 dark:text-slate-300"
          />
          <line x1={182} y1={228} x2={204} y2={228} stroke="var(--diagram-amber)" strokeWidth={3.5} strokeLinecap="round" />
          <SvgKatex
            x={210}
            y={220}
            width={158}
            height={16}
            align="left"
            tex={String.raw`\mathrm{en}\text{ bridge (}\ce{H2N-CH2-CH2-NH2}\text{)}`}
            sizeClass="text-[9.5px]"
            colorClass="text-slate-600 dark:text-slate-300"
          />
          {activeCase.leftCl.length > 0 && (
            <>
              <circle cx={402} cy={228} r={5.5} fill="#16a34a" />
              <SvgKatex
                x={412}
                y={220}
                width={110}
                height={16}
                align="left"
                tex={String.raw`\ce{Cl-}\text{ ligand}`}
                sizeClass="text-[9.5px]"
                colorClass="text-slate-600 dark:text-slate-300"
              />
            </>
          )}
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
          <p className="text-slate-500 dark:text-slate-400">Point Group &amp; Symmetry Test</p>
          <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
            <KatexInline tex={activeCase.pointGroupTex} className="[&_.katex]:text-[0.95em]" /> ·{' '}
            <KatexInline tex={activeCase.symmetryTestTex} className="[&_.katex]:text-[0.92em]" />
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
          <p className="text-slate-500 dark:text-slate-400">Polarimeter Optical Activity</p>
          <p
            className={`mt-1 font-semibold ${
              activeCase.chiral ? 'text-blue-700 dark:text-blue-400' : 'text-emerald-700 dark:text-emerald-400'
            }`}
          >
            <KatexInline tex={activeCase.opticalRotationTex} className="[&_.katex]:text-[0.92em]" />
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
          <p className="text-slate-500 dark:text-slate-400">Stereochemical Takeaway</p>
          <p className="mt-1 leading-snug text-slate-700 dark:text-slate-300">
            <KatexProse text={activeCase.noteTex} />
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Chapter 24.4: LFT pi-Bonding MO Diagram & Jahn-Teller Elongation           */
/* -------------------------------------------------------------------------- */

type PiLigandMode = 'pi-donor' | 'sigma-only' | 'pi-acceptor';
type JtIonKey = 'cu2' | 'cr2' | 'co2_ls';

interface JtIonSpec {
  key: JtIonKey;
  formulaTex: string;
  metalTex: string;
  configTex: string;
  jtFormulaTex: string;
  jtFactor: number;
  eqPm: number;
  axBasePm: number;
  axMaxPm: number;
  occ: {
    dxz: number;
    dyz: number;
    dxy: number;
    dz2: number;
    dx2y2: number;
  };
  noteTex: string;
}

const JT_IONS: JtIonSpec[] = [
  {
    key: 'cu2',
    formulaTex: String.raw`\ce{[Cu(H2O)6]^{2+}}`,
    metalTex: String.raw`\ce{Cu^{2+}}`,
    configTex: String.raw`d^9\;(t_{2g}^6 e_g^3)`,
    jtFormulaTex: String.raw`-\dfrac{1}{2}\delta_1`,
    jtFactor: -0.5,
    eqPm: 197,
    axBasePm: 205,
    axMaxPm: 238,
    occ: { dxz: 2, dyz: 2, dxy: 2, dz2: 2, dx2y2: 1 },
    noteTex: String.raw`Putting $2$ electrons into lowered $d_{z^2}$ and $1$ into raised $d_{x^2 - y^2}$ yields strong $z$-out elongation ($238\;\mathrm{pm}$ axial vs. $197\;\mathrm{pm}$ equatorial).`,
  },
  {
    key: 'cr2',
    formulaTex: String.raw`\ce{[Cr(H2O)6]^{2+}}`,
    metalTex: String.raw`\ce{Cr^{2+}}`,
    configTex: String.raw`\text{HS }d^4\;(t_{2g}^3 e_g^1)`,
    jtFormulaTex: String.raw`-\dfrac{1}{2}\delta_1`,
    jtFactor: -0.5,
    eqPm: 208,
    axBasePm: 215,
    axMaxPm: 242,
    occ: { dxz: 1, dyz: 1, dxy: 1, dz2: 1, dx2y2: 0 },
    noteTex: String.raw`The lone antibonding $e_g^*$ electron drops exclusively into $d_{z^2}$, strongly lengthening the two axial $\ce{Cr-O}$ bonds.`,
  },
  {
    key: 'co2_ls',
    formulaTex: String.raw`\ce{[Co(CN)6]^{4-}}`,
    metalTex: String.raw`\ce{Co^{2+}}`,
    configTex: String.raw`\text{LS }d^7\;(t_{2g}^6 e_g^1)`,
    jtFormulaTex: String.raw`-\dfrac{1}{2}\delta_1`,
    jtFactor: -0.5,
    eqPm: 191,
    axBasePm: 198,
    axMaxPm: 229,
    occ: { dxz: 2, dyz: 2, dxy: 2, dz2: 1, dx2y2: 0 },
    noteTex: String.raw`Unequal $e_g^*$ occupation drives severe axial elongation; in aqueous solution this complex even dissociates an axial $\ce{CN-}$ ligand.`,
  },
];

function LftJahnTellerVisual() {
  const [activeTab, setActiveTab] = useState<'lft' | 'jt'>('lft');
  const [piMode, setPiMode] = useState<PiLigandMode>('pi-acceptor');
  const [piStrength, setPiStrength] = useState<number>(80);
  const [ionKey, setIonKey] = useState<JtIonKey>('cu2');
  const [jtSlider, setJtSlider] = useState<number>(75);

  const selectedIon = JT_IONS.find((i) => i.key === ionKey) ?? JT_IONS[0];

  // LFT MO calculations (smaller SVG y = higher energy)
  const yMetalEg = 148;
  const yMetalT2g = 168;
  const yComplexEgStar = 74;
  const ySigmaSalc = 252;

  const strengthFrac = piMode === 'sigma-only' ? 0 : piStrength / 100;
  const shiftPx = piMode === 'pi-donor' ? -36 * strengthFrac : piMode === 'pi-acceptor' ? 42 * strengthFrac : 0;
  const yComplexT2g = yMetalT2g + shiftPx;

  const yLigandPi = piMode === 'pi-donor' ? 216 : piMode === 'pi-acceptor' ? 98 : 168;
  const yCounterPiMo =
    piMode === 'pi-donor'
      ? yLigandPi + 22 * strengthFrac
      : piMode === 'pi-acceptor'
      ? yLigandPi - 28 * strengthFrac
      : yMetalT2g;

  const baseDeltaCm = 22500;
  const deltaOCm =
    piMode === 'pi-donor'
      ? Math.round(baseDeltaCm - 10500 * strengthFrac)
      : piMode === 'pi-acceptor'
      ? Math.round(baseDeltaCm + 12500 * strengthFrac)
      : baseDeltaCm;
  const deltaOKj = deltaOCm / 83.59;

  // Jahn-Teller calculations
  const effectiveJtFrac = jtSlider / 100;
  const delta1Cm = Math.round(8000 * effectiveJtFrac);
  const jtStabCm = Math.round(selectedIon.jtFactor * delta1Cm);
  const jtStabKj = jtStabCm / 83.59;

  const axBondPm = Math.round(selectedIon.axBasePm + (selectedIon.axMaxPm - selectedIon.axBasePm) * effectiveJtFrac);
  const eqBondPm = selectedIon.eqPm;

  // Orbital y positions in JT diagram
  const yEgOh = 82;
  const yT2gOh = 208;
  const d1Px = 42 * effectiveJtFrac;
  const d2Px = 22 * effectiveJtFrac;
  const yDx2y2 = yEgOh - d1Px;
  const yDz2 = yEgOh + d1Px;
  const yDxy = yT2gOh - (2 / 3) * d2Px;
  const yDxzDyz = yT2gOh + (1 / 3) * d2Px;

  // Octahedron stretch geometry
  const axArm = 52 + 28 * effectiveJtFrac;
  const eqArmX = 56 - 4 * effectiveJtFrac;
  const eqArmY = 18;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
            Interactive LFT <KatexInline tex={String.raw`\pi`} />-Bonding &amp; Jahn-Teller Explorer
          </span>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Switch views to inspect how ligand <KatexInline tex={String.raw`\pi`} />-orbitals control{' '}
            <KatexInline tex={String.raw`\Delta_o`} /> or how <KatexInline tex={String.raw`e_g^*`} /> degeneracy drives tetragonal elongation.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 text-xs dark:border-slate-700 dark:bg-slate-800/80">
          <button
            type="button"
            onClick={() => setActiveTab('lft')}
            className={`cursor-pointer rounded-md px-3 py-1.5 font-medium transition ${
              activeTab === 'lft'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            1. LFT <KatexInline tex={String.raw`\pi`} />-Bonding (<KatexInline tex={String.raw`\Delta_o`} />)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('jt')}
            className={`cursor-pointer rounded-md px-3 py-1.5 font-medium transition ${
              activeTab === 'jt'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            2. Jahn-Teller (<KatexInline tex={String.raw`O_h \to D_{4h}`} />)
          </button>
        </div>
      </div>

      {activeTab === 'lft' ? (
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2 text-xs">
              {(
                [
                  { id: 'pi-donor', prefixTex: String.raw`\pi`, label: '-Donor', ex: String.raw`\ce{Cl-},\;\ce{I-}` },
                  { id: 'sigma-only', prefixTex: String.raw`\sigma`, label: '-Only Donor', ex: String.raw`\ce{NH3},\;\mathrm{en}` },
                  { id: 'pi-acceptor', prefixTex: String.raw`\pi`, label: '-Acceptor', ex: String.raw`\ce{CO},\;\ce{CN-}` },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPiMode(opt.id)}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 font-medium transition ${
                    piMode === opt.id
                      ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  <KatexInline tex={opt.prefixTex} />
                  {opt.label} (<KatexInline tex={opt.ex} />)
                </button>
              ))}
            </div>

            {piMode !== 'sigma-only' && (
              <label className="flex items-center gap-2 text-xs tabular-nums text-slate-700 dark:text-slate-300">
                <span>
                  <KatexInline tex={String.raw`\pi`} />-overlap strength:
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={piStrength}
                  onChange={(e) => setPiStrength(Number(e.target.value))}
                  aria-label="Pi-orbital interaction strength"
                  className="w-28 cursor-pointer accent-blue-700 dark:accent-blue-400"
                />
                <span className="w-9 font-semibold text-slate-900 dark:text-slate-100">
                  <KatexInline tex={String.raw`${piStrength}\%`} />
                </span>
              </label>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 lg:col-span-8 dark:border-slate-800 dark:bg-slate-950/60">
              <svg
                viewBox="0 0 568 286"
                role="img"
                aria-label="Octahedral Ligand Field MO interaction diagram showing t2g shift from ligand pi orbitals"
                className="h-auto w-full select-none"
              >
                {/* Vertical energy axis */}
                <line x1={26} y1={264} x2={26} y2={24} stroke="var(--diagram-muted)" strokeWidth={1.3} />
                <polyline points="22,30 26,22 30,30" fill="none" stroke="var(--diagram-muted)" strokeWidth={1.3} />
                <text x={15} y={146} fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600} transform="rotate(-90 15 146)" textAnchor="middle">
                  Energy
                </text>

                {/* Column titles */}
                <SvgKatex
                  x={44}
                  y={6}
                  width={104}
                  height={22}
                  tex={String.raw`\text{Metal } 3d`}
                  sizeClass="text-[11px] font-semibold"
                />
                <SvgKatex
                  x={196}
                  y={6}
                  width={160}
                  height={22}
                  tex={String.raw`\text{Octahedral } O_h \text{ MOs}`}
                  sizeClass="text-[11px] font-semibold"
                />
                <SvgKatex
                  x={386}
                  y={6}
                  width={156}
                  height={22}
                  tex={String.raw`\text{Ligand Group Orbitals}`}
                  sizeClass="text-[11px] font-semibold"
                />

                {/* Left: Metal 3d (e_g + t_2g) */}
                <line x1={68} y1={yMetalEg} x2={132} y2={yMetalEg} stroke="var(--diagram-ink-soft)" strokeWidth={2.2} />
                <SvgKatex
                  x={28}
                  y={yMetalEg - 11}
                  width={34}
                  height={22}
                  align="right"
                  tex={String.raw`e_g`}
                  sizeClass="text-[11px]"
                  colorClass="text-slate-600 dark:text-slate-300"
                />
                <line x1={68} y1={yMetalT2g} x2={132} y2={yMetalT2g} stroke="var(--diagram-blue)" strokeWidth={2.2} />
                <SvgKatex
                  x={28}
                  y={yMetalT2g - 11}
                  width={34}
                  height={22}
                  align="right"
                  tex={String.raw`t_{2g}`}
                  sizeClass="text-[11px] font-semibold"
                  colorClass="text-blue-700 dark:text-blue-400"
                />

                {/* Right: Ligand sigma SALC (e_g) */}
                <line x1={418} y1={ySigmaSalc} x2={480} y2={ySigmaSalc} stroke="var(--diagram-muted)" strokeWidth={2.2} />
                <SvgKatex
                  x={486}
                  y={ySigmaSalc - 11}
                  width={76}
                  height={22}
                  align="left"
                  tex={String.raw`\sigma\;(e_g)`}
                  sizeClass="text-[10.5px]"
                  colorClass="text-slate-600 dark:text-slate-400"
                />

                {/* Center: e_g* antibonding */}
                <line x1={232} y1={yComplexEgStar} x2={318} y2={yComplexEgStar} stroke="var(--diagram-rose)" strokeWidth={2.6} />
                <SvgKatex
                  x={198}
                  y={yComplexEgStar - 24}
                  width={154}
                  height={20}
                  tex={String.raw`e_g^*\;(\sigma\text{-antibonding})`}
                  sizeClass="text-[10.5px] font-semibold"
                  colorClass="text-rose-700 dark:text-rose-400"
                />

                {/* Correlation lines for e_g */}
                <line x1={132} y1={yMetalEg} x2={232} y2={yComplexEgStar} stroke="var(--diagram-faint)" strokeWidth={1.1} strokeDasharray="4 3" />
                <line x1={318} y1={yComplexEgStar} x2={418} y2={ySigmaSalc} stroke="var(--diagram-faint)" strokeWidth={1.0} strokeDasharray="4 3" />

                {/* Reference nonbonding t_2g guide */}
                <line x1={216} y1={yMetalT2g} x2={334} y2={yMetalT2g} stroke="var(--diagram-grid)" strokeWidth={1.2} strokeDasharray="3 3" />

                {/* Ligand pi orbitals if not sigma-only */}
                {piMode !== 'sigma-only' && (
                  <>
                    <line
                      x1={418}
                      y1={yLigandPi}
                      x2={480}
                      y2={yLigandPi}
                      stroke={piMode === 'pi-donor' ? 'var(--diagram-amber)' : 'var(--diagram-emerald)'}
                      strokeWidth={2.4}
                    />
                    <SvgKatex
                      x={486}
                      y={yLigandPi - 11}
                      width={78}
                      height={22}
                      align="left"
                      tex={piMode === 'pi-donor' ? String.raw`\text{filled } p_\pi` : String.raw`\text{empty } \pi^*`}
                      sizeClass="text-[10.5px] font-semibold"
                      colorClass={
                        piMode === 'pi-donor'
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-emerald-700 dark:text-emerald-400'
                      }
                    />
                    {piMode === 'pi-donor' && <ElectronArrows x={449} y={yLigandPi - 2} count={2} color="var(--diagram-amber)" />}

                    {/* Partner MO */}
                    <line
                      x1={232}
                      y1={yCounterPiMo}
                      x2={318}
                      y2={yCounterPiMo}
                      stroke={piMode === 'pi-donor' ? 'var(--diagram-amber)' : 'var(--diagram-emerald)'}
                      strokeWidth={2.2}
                    />
                    <SvgKatex
                      x={196}
                      y={piMode === 'pi-donor' ? yCounterPiMo + 4 : yCounterPiMo - 23}
                      width={158}
                      height={20}
                      tex={
                        piMode === 'pi-donor'
                          ? String.raw`t_{2g}\;(\text{ligand }\pi)`
                          : String.raw`t_{2g}^*\;(\text{ligand }\pi^*)`
                      }
                      sizeClass="text-[10.5px] font-semibold"
                      colorClass={
                        piMode === 'pi-donor'
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-emerald-700 dark:text-emerald-400'
                      }
                    />
                    {piMode === 'pi-donor' && <ElectronArrows x={275} y={yCounterPiMo - 2} count={2} color="var(--diagram-amber)" />}

                    {/* Correlation lines for pi mixing */}
                    <line x1={132} y1={yMetalT2g} x2={232} y2={yCounterPiMo} stroke="var(--diagram-faint)" strokeWidth={1.1} strokeDasharray="4 3" />
                    <line x1={318} y1={yCounterPiMo} x2={418} y2={yLigandPi} stroke="var(--diagram-faint)" strokeWidth={1.1} strokeDasharray="4 3" />
                    <line x1={318} y1={yComplexT2g} x2={418} y2={yLigandPi} stroke="var(--diagram-faint)" strokeWidth={1.1} strokeDasharray="4 3" />
                  </>
                )}

                {/* Center: Metal-centered frontier t_2g */}
                <line x1={132} y1={yMetalT2g} x2={232} y2={yComplexT2g} stroke="var(--diagram-blue)" strokeWidth={1.2} strokeDasharray="4 3" />
                <line x1={232} y1={yComplexT2g} x2={318} y2={yComplexT2g} stroke="var(--diagram-blue)" strokeWidth={3} />
                <SvgKatex
                  x={196}
                  y={yComplexT2g + 4}
                  width={158}
                  height={20}
                  tex={
                    piMode === 'pi-donor'
                      ? String.raw`t_{2g}^*\;(\text{raised})`
                      : piMode === 'pi-acceptor'
                      ? String.raw`t_{2g}\;(\text{lowered})`
                      : String.raw`t_{2g}\;(\text{nonbonding})`
                  }
                  sizeClass="text-[10.5px] font-semibold"
                  colorClass="text-blue-700 dark:text-blue-400"
                />

                {/* Delta_o double-headed vertical arrow */}
                <line x1={202} y1={yComplexEgStar + 3} x2={202} y2={yComplexT2g - 3} stroke="var(--diagram-ink)" strokeWidth={1.8} />
                <polyline points={`198,${yComplexEgStar + 9} 202,${yComplexEgStar + 3} 206,${yComplexEgStar + 9}`} fill="none" stroke="var(--diagram-ink)" strokeWidth={1.6} />
                <polyline points={`198,${yComplexT2g - 9} 202,${yComplexT2g - 3} 206,${yComplexT2g - 9}`} fill="none" stroke="var(--diagram-ink)" strokeWidth={1.6} />
                <rect
                  x={152}
                  y={(yComplexEgStar + yComplexT2g) / 2 - 12}
                  width={42}
                  height={24}
                  rx={4}
                  fill="var(--diagram-surface)"
                  stroke="var(--diagram-border)"
                  strokeWidth={1}
                />
                <SvgKatex
                  x={152}
                  y={(yComplexEgStar + yComplexT2g) / 2 - 12}
                  width={42}
                  height={24}
                  tex={String.raw`\Delta_o`}
                  sizeClass="text-[11.5px] font-semibold"
                />
              </svg>
            </div>

            <div className="space-y-2.5 text-xs lg:col-span-4">
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
                <p className="text-slate-500 dark:text-slate-400">Resulting Crystal Field Gap</p>
                <p className="mt-1 text-base font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  <KatexInline tex={String.raw`\Delta_o \approx ${deltaOCm.toLocaleString()}\;\mathrm{cm^{-1}}`} />
                </p>
                <p className="mt-0.5 text-[11.5px] font-medium text-blue-700 tabular-nums dark:text-blue-400">
                  <KatexInline tex={String.raw`${deltaOKj.toFixed(1)}\;\mathrm{kJ\cdot mol^{-1}}`} />
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
                <p className="text-slate-500 dark:text-slate-400">Spectrochemical Class</p>
                <p
                  className={`mt-1 text-sm font-bold ${
                    piMode === 'pi-donor'
                      ? 'text-amber-700 dark:text-amber-400'
                      : piMode === 'pi-acceptor'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-blue-700 dark:text-blue-400'
                  }`}
                >
                  {piMode === 'pi-donor' ? (
                    <>Weak-Field Ligand (Small <KatexInline tex={String.raw`\Delta_o`} />)</>
                  ) : piMode === 'pi-acceptor' ? (
                    <>Strong-Field Ligand (Large <KatexInline tex={String.raw`\Delta_o`} />)</>
                  ) : (
                    'Intermediate-Field Ligand'
                  )}
                </p>
                <p className="mt-1.5 leading-relaxed text-slate-600 dark:text-slate-300">
                  <KatexProse
                    text={
                      piMode === 'pi-donor'
                        ? String.raw`Filled ligand $p_\pi$ lone pairs mix below metal $t_{2g}$, pushing the metal-centered $t_{2g}^*$ orbital upward toward $e_g^*$ and shrinking $\Delta_o$.`
                        : piMode === 'pi-acceptor'
                        ? String.raw`Empty ligand $\pi^*$ orbitals sit above metal $t_{2g}$ and accept $d_\pi \to \pi^*$ backbonding, pulling metal $t_{2g}$ downward and widening $\Delta_o$.`
                        : String.raw`Pure $\sigma$-donors carry no accessible $\pi$ orbitals of $t_{2g}$ symmetry, leaving the metal $t_{2g}$ set strictly nonbonding.`
                    }
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5 text-xs">
              {JT_IONS.map((ion) => (
                <button
                  key={ion.key}
                  type="button"
                  onClick={() => setIonKey(ion.key)}
                  className={`cursor-pointer rounded-lg border px-2.5 py-1.5 font-medium transition ${
                    ionKey === ion.key
                      ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  <KatexInline tex={ion.formulaTex} />
                </button>
              ))}
            </div>

            <label className="flex items-center gap-2 text-xs tabular-nums text-slate-700 dark:text-slate-300">
              <span>
                <KatexInline tex={String.raw`z`} />-out elongation (<KatexInline tex={String.raw`\delta_1`} />):
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={jtSlider}
                onChange={(e) => setJtSlider(Number(e.target.value))}
                aria-label="Jahn-Teller tetragonal elongation amplitude"
                className="w-28 cursor-pointer accent-blue-700 dark:accent-blue-400"
              />
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                <KatexInline tex={String.raw`${delta1Cm.toLocaleString()}\;\mathrm{cm^{-1}}`} />
              </span>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            {/* Left: Live Octahedral z-out stretch */}
            <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 lg:col-span-4 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-center text-[11.5px] font-bold text-slate-800 dark:text-slate-200">
                Geometry: <KatexInline tex={effectiveJtFrac > 0.05 ? String.raw`D_{4h}\;(z\text{-out})` : String.raw`O_h\;\text{(regular)}`} />
              </p>
              <svg
                viewBox="0 0 230 236"
                role="img"
                aria-label="Octahedral complex undergoing axial z-out tetragonal elongation"
                className="mt-1 h-auto w-full select-none"
              >
                <polygon
                  points={`${110 - eqArmX},114 ${110 + 18},${114 - eqArmY} ${110 + eqArmX},114 ${110 - 18},${114 + eqArmY}`}
                  fill="var(--diagram-blue)"
                  fillOpacity={0.12}
                  stroke="var(--diagram-blue)"
                  strokeWidth={1.1}
                  strokeDasharray="3 2"
                />

                <line
                  x1={110}
                  y1={114}
                  x2={110}
                  y2={114 - axArm}
                  stroke="var(--diagram-rose)"
                  strokeWidth={effectiveJtFrac > 0.05 ? 2.2 : 2.6}
                  strokeDasharray={effectiveJtFrac > 0.25 ? '5 3' : undefined}
                />
                <line
                  x1={110}
                  y1={114}
                  x2={110}
                  y2={114 + axArm}
                  stroke="var(--diagram-rose)"
                  strokeWidth={effectiveJtFrac > 0.05 ? 2.2 : 2.6}
                  strokeDasharray={effectiveJtFrac > 0.25 ? '5 3' : undefined}
                />

                <line x1={110} y1={114} x2={110 - eqArmX} y2={114} stroke="var(--diagram-blue)" strokeWidth={2.5} />
                <line x1={110} y1={114} x2={110 + eqArmX} y2={114} stroke="var(--diagram-blue)" strokeWidth={2.5} />
                <line x1={110} y1={114} x2={110 + 18} y2={114 - eqArmY} stroke="var(--diagram-blue)" strokeWidth={2.0} />
                <line x1={110} y1={114} x2={110 - 18} y2={114 + eqArmY} stroke="var(--diagram-blue)" strokeWidth={2.8} />

                {[
                  { cx: 110 - eqArmX, cy: 114 },
                  { cx: 110 + eqArmX, cy: 114 },
                  { cx: 110 + 18, cy: 114 - eqArmY },
                  { cx: 110 - 18, cy: 114 + eqArmY },
                ].map((pt, idx) => (
                  <circle key={idx} cx={pt.cx} cy={pt.cy} r={8.5} fill="var(--diagram-blue)" stroke="var(--diagram-surface)" strokeWidth={1.6} />
                ))}

                <circle cx={110} cy={114 - axArm} r={9.5} fill="var(--diagram-rose)" stroke="var(--diagram-surface)" strokeWidth={1.6} />
                <circle cx={110} cy={114 + axArm} r={9.5} fill="var(--diagram-rose)" stroke="var(--diagram-surface)" strokeWidth={1.6} />

                <circle cx={110} cy={114} r={14.5} fill="var(--diagram-ink)" stroke="var(--diagram-surface)" strokeWidth={2} />
                <SvgKatex
                  x={94}
                  y={104}
                  width={32}
                  height={20}
                  tex={selectedIon.metalTex}
                  sizeClass="text-[9.2px]"
                  colorClass="text-white dark:text-slate-950"
                />

                <SvgKatex
                  x={120}
                  y={114 - axArm / 2 - 10}
                  width={106}
                  height={20}
                  align="left"
                  tex={String.raw`r_{\mathrm{ax}} = ${axBondPm}\;\mathrm{pm}`}
                  sizeClass="text-[9.8px] font-semibold"
                  colorClass="text-rose-700 dark:text-rose-400"
                />
                <SvgKatex
                  x={40}
                  y={212}
                  width={140}
                  height={20}
                  align="center"
                  tex={String.raw`r_{\mathrm{eq}} = ${eqBondPm}\;\mathrm{pm}`}
                  sizeClass="text-[9.8px] font-semibold"
                  colorClass="text-blue-700 dark:text-blue-400"
                />
              </svg>
            </div>

            {/* Right: Live Oh -> D4h Splitting Diagram */}
            <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 lg:col-span-8 dark:border-slate-800 dark:bg-slate-950/60">
              <svg
                viewBox="0 0 496 266"
                role="img"
                aria-label="Octahedral to D4h tetragonal d-orbital splitting diagram with electron spin arrows"
                className="h-auto w-full select-none"
              >
                <SvgKatex
                  x={24}
                  y={4}
                  width={126}
                  height={22}
                  tex={String.raw`\text{Regular } O_h`}
                  sizeClass="text-[11px] font-semibold"
                />
                <SvgKatex
                  x={224}
                  y={4}
                  width={216}
                  height={22}
                  tex={String.raw`\text{Tetragonal } D_{4h}\;(z\text{-out})`}
                  sizeClass="text-[11px] font-semibold"
                />

                {/* Oh e_g */}
                <line x1={52} y1={yEgOh} x2={82} y2={yEgOh} stroke="var(--diagram-ink-soft)" strokeWidth={2.4} />
                <line x1={92} y1={yEgOh} x2={122} y2={yEgOh} stroke="var(--diagram-ink-soft)" strokeWidth={2.4} />
                <SvgKatex
                  x={8}
                  y={yEgOh - 11}
                  width={38}
                  height={22}
                  align="right"
                  tex={String.raw`e_g^*`}
                  sizeClass="text-[11px] font-semibold"
                  colorClass="text-slate-700 dark:text-slate-300"
                />

                {/* Oh t_2g */}
                <line x1={38} y1={yT2gOh} x2={64} y2={yT2gOh} stroke="var(--diagram-ink-soft)" strokeWidth={2.4} />
                <line x1={72} y1={yT2gOh} x2={98} y2={yT2gOh} stroke="var(--diagram-ink-soft)" strokeWidth={2.4} />
                <line x1={106} y1={yT2gOh} x2={132} y2={yT2gOh} stroke="var(--diagram-ink-soft)" strokeWidth={2.4} />
                <SvgKatex
                  x={4}
                  y={yT2gOh - 11}
                  width={28}
                  height={22}
                  align="right"
                  tex={String.raw`t_{2g}`}
                  sizeClass="text-[11px] font-semibold"
                  colorClass="text-slate-700 dark:text-slate-300"
                />

                {/* Correlation lines */}
                <line x1={124} y1={yEgOh} x2={244} y2={yDx2y2} stroke="var(--diagram-faint)" strokeWidth={1.1} strokeDasharray="4 3" />
                <line x1={124} y1={yEgOh} x2={244} y2={yDz2} stroke="var(--diagram-faint)" strokeWidth={1.1} strokeDasharray="4 3" />
                <line x1={134} y1={yT2gOh} x2={244} y2={yDxy} stroke="var(--diagram-faint)" strokeWidth={1.1} strokeDasharray="4 3" />
                <line x1={134} y1={yT2gOh} x2={244} y2={yDxzDyz} stroke="var(--diagram-faint)" strokeWidth={1.1} strokeDasharray="4 3" />

                {/* b1g: d_x2-y2 */}
                <line x1={248} y1={yDx2y2} x2={308} y2={yDx2y2} stroke="var(--diagram-rose)" strokeWidth={2.5} />
                <ElectronArrows x={278} y={yDx2y2 - 2} count={selectedIon.occ.dx2y2} color="var(--diagram-rose)" />
                <SvgKatex
                  x={318}
                  y={yDx2y2 - 14}
                  width={172}
                  height={28}
                  align="left"
                  tex={String.raw`d_{x^2 - y^2}\;\left(+\dfrac{1}{2}\delta_1\right)`}
                  sizeClass="text-[10px] font-semibold"
                  colorClass="text-rose-700 dark:text-rose-400"
                />

                {/* a1g: d_z2 */}
                <line x1={248} y1={yDz2} x2={308} y2={yDz2} stroke="var(--diagram-emerald)" strokeWidth={2.5} />
                <ElectronArrows x={278} y={yDz2 - 2} count={selectedIon.occ.dz2} color="var(--diagram-emerald)" />
                <SvgKatex
                  x={318}
                  y={yDz2 - 14}
                  width={172}
                  height={28}
                  align="left"
                  tex={String.raw`d_{z^2}\;\left(-\dfrac{1}{2}\delta_1\right)`}
                  sizeClass="text-[10px] font-semibold"
                  colorClass="text-emerald-700 dark:text-emerald-400"
                />

                {/* b2g: d_xy */}
                <line x1={248} y1={yDxy} x2={308} y2={yDxy} stroke="var(--diagram-blue)" strokeWidth={2.3} />
                <ElectronArrows x={278} y={yDxy - 2} count={selectedIon.occ.dxy} color="var(--diagram-blue)" />
                <SvgKatex
                  x={318}
                  y={yDxy - 14}
                  width={172}
                  height={28}
                  align="left"
                  tex={String.raw`d_{xy}\;\left(+\dfrac{2}{3}\delta_2\right)`}
                  sizeClass="text-[10px] font-semibold"
                  colorClass="text-blue-700 dark:text-blue-400"
                />

                {/* eg: d_xz, d_yz */}
                <line x1={242} y1={yDxzDyz} x2={276} y2={yDxzDyz} stroke="var(--diagram-blue)" strokeWidth={2.3} />
                <line x1={284} y1={yDxzDyz} x2={318} y2={yDxzDyz} stroke="var(--diagram-blue)" strokeWidth={2.3} />
                <ElectronArrows x={259} y={yDxzDyz - 2} count={selectedIon.occ.dxz} color="var(--diagram-blue)" />
                <ElectronArrows x={301} y={yDxzDyz - 2} count={selectedIon.occ.dyz} color="var(--diagram-blue)" />
                <SvgKatex
                  x={326}
                  y={yDxzDyz - 14}
                  width={166}
                  height={28}
                  align="left"
                  tex={String.raw`d_{xz},\,d_{yz}\;\left(-\dfrac{1}{3}\delta_2\right)`}
                  sizeClass="text-[10px] font-semibold"
                  colorClass="text-blue-700 dark:text-blue-400"
                />

                {/* delta1 bracket */}
                {d1Px > 8 && (
                  <>
                    <line x1={226} y1={yDx2y2 + 2} x2={226} y2={yDz2 - 2} stroke="var(--diagram-ink)" strokeWidth={1.5} />
                    <SvgKatex
                      x={194}
                      y={(yDx2y2 + yDz2) / 2 - 11}
                      width={26}
                      height={22}
                      align="right"
                      tex={String.raw`\delta_1`}
                      sizeClass="text-[11px] font-semibold"
                    />
                  </>
                )}
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
              <p className="text-slate-500 dark:text-slate-400">Configuration &amp; JT Class</p>
              <p className="mt-0.5 font-bold text-slate-900 dark:text-slate-100">
                <KatexInline tex={selectedIon.configTex} /> ·{' '}
                <span className="text-rose-700 dark:text-rose-400">Strong JT</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 tabular-nums dark:border-slate-800 dark:bg-slate-800/50">
              <p className="text-slate-500 dark:text-slate-400">Net Stabilization Energy</p>
              <p className="mt-0.5 font-bold text-emerald-700 dark:text-emerald-400">
                <KatexInline
                  tex={String.raw`\Delta E_{\mathrm{JT}} = ${selectedIon.jtFormulaTex} = ${jtStabCm.toLocaleString()}\;\mathrm{cm^{-1}}\;(${jtStabKj.toFixed(1)}\;\mathrm{kJ\cdot mol^{-1}})`}
                  className="[&_.katex]:text-[0.94em]"
                />
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
              <p className="text-slate-500 dark:text-slate-400">Physical Takeaway</p>
              <p className="mt-0.5 leading-snug text-slate-700 dark:text-slate-300">
                <KatexProse text={selectedIon.noteTex} />
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Chapter 24.5: UV-Vis Spectroscopy, Color Wheel & Quantum Selection Rules   */
/* -------------------------------------------------------------------------- */

type SelectionRegimeId = 'hs-d5' | 'oh-dd' | 'td-pd' | 'ct';

interface UvVisPreset {
  id: string;
  formulaTex: string;
  configTex: string;
  lambdaNm: number;
  extraPeaksNm?: Array<{ nm: number; relHeight: number; width: number }>;
  epsilon: number;
  regime: SelectionRegimeId;
  ruleEqTex: string;
  ruleBadgeClass: string;
  observedName: string;
  observedHex: string;
  swatchOpacity: number;
  noteTex: string;
  racahNoteTex?: string;
}

const UVVIS_PRESETS: UvVisPreset[] = [
  {
    id: 'mn-aq',
    formulaTex: String.raw`\ce{[Mn(H2O)6]^{2+}}`,
    configTex: String.raw`\text{HS }d^5\;(O_h)`,
    lambdaNm: 530,
    epsilon: 0.02,
    regime: 'hs-d5',
    ruleEqTex: String.raw`\Delta S \neq 0,\;\Delta\ell = 0\;(g \to g)`,
    ruleBadgeClass: 'text-slate-700 dark:text-slate-300',
    observedName: 'Ultra-faint pink',
    observedHex: '#f8d7e3',
    swatchOpacity: 0.16,
    noteTex: String.raw`Every $d$-$d$ excitation in high-spin $d^5$ flips a spin ($\Delta S = -1$) and preserves gerade parity ($g \to g$), dropping $\varepsilon$ to $0.02\;\mathrm{L\cdot mol^{-1}\cdot cm^{-1}}$.`,
  },
  {
    id: 'ti-aq',
    formulaTex: String.raw`\ce{[Ti(H2O)6]^{3+}}`,
    configTex: String.raw`d^1\;(O_h)`,
    lambdaNm: 493,
    epsilon: 5,
    regime: 'oh-dd',
    ruleEqTex: String.raw`\Delta S = 0,\;\Delta\ell = 0\;(g \to g,\text{ vibronic})`,
    ruleBadgeClass: 'text-blue-700 dark:text-blue-400',
    observedName: 'Red-violet / purple',
    observedHex: '#8b3a8f',
    swatchOpacity: 0.45,
    noteTex: String.raw`Single $t_{2g} \to e_g$ band directly gives $\Delta_o = 20{,}284\;\mathrm{cm^{-1}}$ ($242.7\;\mathrm{kJ\cdot mol^{-1}}$); weak vibronic coupling partially relaxes the Laporte rule.`,
  },
  {
    id: 'ni-aq',
    formulaTex: String.raw`\ce{[Ni(H2O)6]^{2+}}`,
    configTex: String.raw`d^8\;(O_h)`,
    lambdaNm: 725,
    extraPeaksNm: [
      { nm: 395, relHeight: 0.92, width: 28 },
      { nm: 725, relHeight: 0.72, width: 52 },
    ],
    epsilon: 5,
    regime: 'oh-dd',
    ruleEqTex: String.raw`\Delta S = 0,\;\Delta\ell = 0\;(3\text{ bands})`,
    ruleBadgeClass: 'text-emerald-700 dark:text-emerald-400',
    observedName: 'Pale emerald green',
    observedHex: '#34a86e',
    swatchOpacity: 0.48,
    noteTex: String.raw`Absorbs violet ($395\;\mathrm{nm}$), red ($725\;\mathrm{nm}$), and near-IR ($1{,}176\;\mathrm{nm}$), leaving a clean green transmission window near $500\;\mathrm{nm}$.`,
    racahNoteTex: String.raw`\Delta_o = 8{,}500\;\mathrm{cm^{-1}},\;B = 907\;\mathrm{cm^{-1}},\;\beta = \dfrac{B}{B_0} = 0.871`,
  },
  {
    id: 'cu-nh3',
    formulaTex: String.raw`\ce{[Cu(NH3)4(H2O)2]^{2+}}`,
    configTex: String.raw`d^9\;(D_{4h})`,
    lambdaNm: 600,
    epsilon: 55,
    regime: 'oh-dd',
    ruleEqTex: String.raw`\Delta S = 0,\;\Delta\ell = 0\;(\text{vibronic } D_{4h})`,
    ruleBadgeClass: 'text-blue-700 dark:text-blue-400',
    observedName: 'Deep royal blue',
    observedHex: '#1d4ed8',
    swatchOpacity: 0.72,
    noteTex: String.raw`Stronger $\ce{NH3}$ ligand field shifts absorption into orange ($600\;\mathrm{nm}$), transmitting deep royal blue.`,
  },
  {
    id: 'co-cl4',
    formulaTex: String.raw`\ce{[CoCl4]^{2-}}`,
    configTex: String.raw`d^7\;(T_d)`,
    lambdaNm: 625,
    epsilon: 600,
    regime: 'td-pd',
    ruleEqTex: String.raw`\Delta S = 0,\;\text{no }i\;(p\text{-}d\text{ mixing})`,
    ruleBadgeClass: 'text-indigo-700 dark:text-indigo-400',
    observedName: 'Vivid cobalt blue',
    observedHex: '#1e40af',
    swatchOpacity: 0.88,
    noteTex: String.raw`Tetrahedral $T_d$ lacks an inversion center, allowing direct $p$-$d$ orbital mixing that boosts $\varepsilon$ roughly $60$-fold over octahedral $\ce{Co^{2+}}$.`,
  },
  {
    id: 'mno4',
    formulaTex: String.raw`\ce{MnO4-}`,
    configTex: String.raw`d^0\;(T_d,\;\mathrm{LMCT})`,
    lambdaNm: 525,
    epsilon: 2400,
    regime: 'ct',
    ruleEqTex: String.raw`\Delta S = 0,\;\Delta\ell = \pm 1\;(\mathrm{LMCT})`,
    ruleBadgeClass: 'text-purple-700 dark:text-purple-400',
    observedName: 'Intense deep purple',
    observedHex: '#6b21a8',
    swatchOpacity: 0.96,
    noteTex: String.raw`Zero $d$ electrons exist in $\ce{Mn(+7)}$; its intense purple color arises from a fully allowed $\ce{O}\;2p \to \ce{Mn}\;3d$ charge-transfer band.`,
  },
];

const SELECTION_REGIMES: Array<{
  id: SelectionRegimeId;
  titleTex: string;
  ruleTex: string;
  rangeTex: string;
  activeClass: string;
  dotColor: string;
}> = [
  {
    id: 'hs-d5',
    titleTex: String.raw`\mathrm{HS}\;d^5`,
    ruleTex: String.raw`\Delta S \neq 0,\;\Delta\ell = 0`,
    rangeTex: String.raw`10^{-2}\text{ to }10^{-1}`,
    activeClass: 'border-slate-500 bg-slate-100/90 dark:border-slate-400 dark:bg-slate-800/80',
    dotColor: 'bg-slate-400',
  },
  {
    id: 'oh-dd',
    titleTex: String.raw`O_h\;d\text{-}d`,
    ruleTex: String.raw`\Delta S = 0,\;\Delta\ell = 0`,
    rangeTex: String.raw`5\text{ to }50`,
    activeClass: 'border-blue-600 bg-blue-50/90 dark:border-blue-400 dark:bg-blue-950/60',
    dotColor: 'bg-blue-500',
  },
  {
    id: 'td-pd',
    titleTex: String.raw`T_d\;p\text{-}d`,
    ruleTex: String.raw`\Delta S = 0,\;\text{no }i`,
    rangeTex: String.raw`2\times 10^2\text{ to }10^3`,
    activeClass: 'border-emerald-600 bg-emerald-50/90 dark:border-emerald-400 dark:bg-emerald-950/60',
    dotColor: 'bg-emerald-500',
  },
  {
    id: 'ct',
    titleTex: String.raw`\mathrm{LMCT}/\mathrm{MLCT}`,
    ruleTex: String.raw`\Delta S = 0,\;\Delta\ell = \pm 1`,
    rangeTex: String.raw`10^3\text{ to }10^5`,
    activeClass: 'border-rose-600 bg-rose-50/90 dark:border-rose-400 dark:bg-rose-950/60',
    dotColor: 'bg-rose-500',
  },
];

function wavelengthToColorInfo(nm: number): {
  absorbedName: string;
  observedName: string;
  observedHex: string;
} {
  if (nm < 430) return { absorbedName: 'Violet', observedName: 'Yellow', observedHex: '#eab308' };
  if (nm < 490) return { absorbedName: 'Blue', observedName: 'Orange', observedHex: '#ea580c' };
  if (nm < 520) return { absorbedName: 'Blue-Green', observedName: 'Red-violet / purple', observedHex: '#9333ea' };
  if (nm < 565) return { absorbedName: 'Green', observedName: 'Deep purple', observedHex: '#a21caf' };
  if (nm < 620) return { absorbedName: 'Yellow-Orange', observedName: 'Blue', observedHex: '#2563eb' };
  return { absorbedName: 'Red', observedName: 'Blue-green', observedHex: '#059669' };
}

const WHEEL_SECTORS = [
  { name: 'Violet', color: '#7c3aed', startDeg: -90, endDeg: -30 },
  { name: 'Blue', color: '#2563eb', startDeg: -30, endDeg: 30 },
  { name: 'Green', color: '#16a34a', startDeg: 30, endDeg: 90 },
  { name: 'Yellow', color: '#eab308', startDeg: 90, endDeg: 150 },
  { name: 'Orange', color: '#ea580c', startDeg: 150, endDeg: 210 },
  { name: 'Red', color: '#dc2626', startDeg: 210, endDeg: 270 },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function sectorPath(cx: number, cy: number, rIn: number, rOut: number, startDeg: number, endDeg: number) {
  const p1 = polarToCartesian(cx, cy, rOut, startDeg);
  const p2 = polarToCartesian(cx, cy, rOut, endDeg);
  const p3 = polarToCartesian(cx, cy, rIn, endDeg);
  const p4 = polarToCartesian(cx, cy, rIn, startDeg);
  return `M ${p1.x} ${p1.y} A ${rOut} ${rOut} 0 0 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${rIn} ${rIn} 0 0 0 ${p4.x} ${p4.y} Z`;
}

function lambdaToWheelAngle(nm: number): number {
  const clamped = Math.max(390, Math.min(740, nm));
  if (clamped < 430) return -90 + ((clamped - 390) / 40) * 60;
  if (clamped < 490) return -30 + ((clamped - 430) / 60) * 60;
  if (clamped < 560) return 30 + ((clamped - 490) / 70) * 60;
  if (clamped < 585) return 90 + ((clamped - 560) / 25) * 60;
  if (clamped < 620) return 150 + ((clamped - 585) / 35) * 60;
  return 210 + ((clamped - 620) / 120) * 60;
}

function UvVisColorSelectionVisual() {
  const [selectedId, setSelectedId] = useState<string>('ti-aq');
  const [customNm, setCustomNm] = useState<number>(493);

  const isCustom = selectedId === 'custom';
  const preset = UVVIS_PRESETS.find((p) => p.id === selectedId) ?? UVVIS_PRESETS[1];

  const activeLambda = isCustom ? customNm : preset.lambdaNm;
  const customInfo = wavelengthToColorInfo(customNm);

  const wavenumber = Math.round(1e7 / activeLambda);
  const energyKj = 1.1963e5 / activeLambda;
  const observedHex = isCustom ? customInfo.observedHex : preset.observedHex;
  const observedName = isCustom ? customInfo.observedName : preset.observedName;
  const swatchOpacity = isCustom ? 0.65 : preset.swatchOpacity;
  const activeEpsilon = isCustom ? 25 : preset.epsilon;
  const activeRegime: SelectionRegimeId = isCustom ? 'oh-dd' : preset.regime;

  const minNm = 360;
  const maxNm = 820;
  const xMin = 36;
  const xMax = 356;
  const yBase = 148;
  const yTop = 28;
  const nmToX = (nm: number) => xMin + ((nm - minNm) / (maxNm - minNm)) * (xMax - xMin);

  const peaks =
    !isCustom && preset.extraPeaksNm
      ? preset.extraPeaksNm
      : [{ nm: activeLambda, relHeight: 0.92, width: isCustom ? 38 : preset.id === 'mno4' ? 28 : 44 }];

  const pts: string[] = [];
  for (let nm = minNm; nm <= maxNm; nm += 4) {
    let val = 0;
    for (const pk of peaks) {
      val += pk.relHeight * Math.exp(-0.5 * ((nm - pk.nm) / pk.width) ** 2);
    }
    const clampedVal = Math.min(1, val);
    const px = nmToX(nm);
    const py = yBase - clampedVal * (yBase - yTop);
    pts.push(`${nm === minNm ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  const spectrumLinePath = pts.join(' ');
  const spectrumAreaPath = `${spectrumLinePath} L ${xMax} ${yBase} L ${xMin} ${yBase} Z`;

  const absAngle = lambdaToWheelAngle(activeLambda);
  const obsAngle = absAngle + 180;
  const absPt = polarToCartesian(102, 102, 74, absAngle);
  const obsPt = polarToCartesian(102, 102, 74, obsAngle);

  const logMin = -2;
  const logMax = 5;
  const logEps = Math.log10(Math.max(0.01, activeEpsilon));
  const epsToX = (l: number) => 16 + ((l - logMin) / (logMax - logMin)) * 668;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
            UV-Vis Absorption, Complementary Color Wheel &amp; Selection-Rule Intensity Ladder
          </span>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Select a transition-metal complex or sweep <KatexInline tex={String.raw`\lambda_{\max}`} /> to connect absorbed photon energy to observed color and molar absorptivity{' '}
            <KatexInline tex={String.raw`\varepsilon`} />.
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
        {UVVIS_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelectedId(p.id)}
            className={`cursor-pointer rounded-lg border px-2.5 py-1.5 font-medium transition ${
              selectedId === p.id
                ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <KatexInline tex={p.formulaTex} />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setSelectedId('custom')}
          className={`cursor-pointer rounded-lg border px-2.5 py-1.5 font-medium transition ${
            isCustom
              ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200'
              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          Custom <KatexInline tex={String.raw`\lambda_{\max}`} />
        </button>

        {isCustom && (
          <label className="ml-auto flex items-center gap-2 tabular-nums text-slate-700 dark:text-slate-300">
            <span>
              <KatexInline tex={String.raw`\lambda_{\max}`} />:
            </span>
            <input
              type="range"
              min={395}
              max={730}
              step={5}
              value={customNm}
              onChange={(e) => setCustomNm(Number(e.target.value))}
              aria-label="Custom peak absorption wavelength in nanometers"
              className="w-28 cursor-pointer accent-blue-700 dark:accent-blue-400"
            />
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              <KatexInline tex={String.raw`${customNm}\;\mathrm{nm}`} />
            </span>
          </label>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
        {/* 1. Complementary Color Wheel + Solution Cuvette (Locked Fixed Geometry) */}
        <div className="flex flex-col justify-between rounded-lg border border-slate-200/80 bg-slate-50/70 p-3.5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950/60">
          <p className="text-[12px] font-bold text-slate-800 dark:text-slate-200">
            1. Complementary Color Wheel &amp; Solution Cuvette
          </p>

          <div className="my-2 grid h-48 grid-cols-[176px_112px] items-center justify-center gap-3">
            {/* Fixed-position Color Wheel */}
            <div className="flex h-44 w-44 items-center justify-center">
              <svg
                viewBox="0 0 204 204"
                role="img"
                aria-label="Complementary visible color wheel connecting absorbed wavelength to transmitted color"
                className="h-44 w-44 shrink-0 select-none"
              >
                {WHEEL_SECTORS.map((sec) => (
                  <path
                    key={sec.name}
                    d={sectorPath(102, 102, 42, 86, sec.startDeg, sec.endDeg)}
                    fill={sec.color}
                    fillOpacity={0.82}
                    stroke="var(--diagram-surface)"
                    strokeWidth={2}
                  />
                ))}
                {WHEEL_SECTORS.map((sec) => {
                  const mid = (sec.startDeg + sec.endDeg) / 2;
                  const pos = polarToCartesian(102, 102, 64, mid);
                  return (
                    <text
                      key={sec.name + '-lbl'}
                      x={pos.x}
                      y={pos.y + 3}
                      fill="#ffffff"
                      fontSize={9.2}
                      fontWeight={700}
                      textAnchor="middle"
                    >
                      {sec.name}
                    </text>
                  );
                })}

                <circle cx={102} cy={102} r={40} fill="var(--diagram-surface)" stroke="var(--diagram-border)" strokeWidth={1.2} />

                <line
                  x1={absPt.x}
                  y1={absPt.y}
                  x2={obsPt.x}
                  y2={obsPt.y}
                  stroke="var(--diagram-ink)"
                  strokeWidth={2}
                  strokeDasharray="3 2"
                />
                <circle cx={absPt.x} cy={absPt.y} r={6} fill="var(--diagram-ink)" stroke="#ffffff" strokeWidth={1.8} />
                <circle cx={obsPt.x} cy={obsPt.y} r={6} fill={observedHex} stroke="#ffffff" strokeWidth={1.8} />

                <SvgKatex
                  x={66}
                  y={84}
                  width={72}
                  height={16}
                  tex={String.raw`\lambda_{\max}`}
                  sizeClass="text-[9.5px] font-semibold"
                  colorClass="text-slate-500 dark:text-slate-400"
                />
                <SvgKatex
                  x={66}
                  y={100}
                  width={72}
                  height={20}
                  tex={String.raw`${activeLambda}\;\mathrm{nm}`}
                  sizeClass="text-[11px] font-semibold"
                />
              </svg>
            </div>

            {/* Fixed-position Solution Cuvette */}
            <div className="flex h-44 w-28 flex-col items-center justify-start pt-3">
              <svg
                viewBox="0 0 68 112"
                role="img"
                aria-label="Cuvette showing observed solution color and optical density"
                className="h-28 w-16 shrink-0 select-none"
              >
                <rect x={10} y={8} width={48} height={96} rx={5} fill="var(--diagram-surface)" stroke="var(--diagram-muted)" strokeWidth={1.8} />
                <rect x={13} y={28} width={42} height={73} rx={3} fill={observedHex} fillOpacity={swatchOpacity} />
                <line x1={13} y1={28} x2={55} y2={28} stroke={observedHex} strokeOpacity={Math.min(1, swatchOpacity + 0.25)} strokeWidth={1.5} />
                <line x1={20} y1={34} x2={20} y2={92} stroke="#ffffff" strokeOpacity={0.35} strokeWidth={2.5} strokeLinecap="round" />
              </svg>
              <span className="mt-1.5 flex h-8 w-full items-start justify-center text-center text-[11px] font-semibold leading-tight text-slate-800 dark:text-slate-200">
                {observedName}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-200/70 pt-2 text-[11px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
            <span>
              Black dot: Absorbed <KatexInline tex={String.raw`\lambda_{\max}`} className="[&_.katex]:text-[0.95em]" />
            </span>
            <span>Colored dot: Transmitted</span>
          </div>
        </div>

        {/* 2. UV-Vis Absorption Spectrum SVG */}
        <div className="flex flex-col justify-between rounded-lg border border-slate-200/80 bg-slate-50/70 p-3.5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[12px] font-bold text-slate-800 dark:text-slate-200">
              2. Simulated Visible Absorption Profile (<KatexInline tex={String.raw`A(\lambda)`} className="[&_.katex]:text-[0.95em]" />)
            </p>
            <span className="text-[11px] font-semibold text-blue-700 tabular-nums dark:text-blue-400">
              <KatexInline
                tex={String.raw`\tilde{\nu} = ${wavenumber.toLocaleString()}\;\mathrm{cm^{-1}}, \quad \Delta E = ${energyKj.toFixed(1)}\;\mathrm{kJ\cdot mol^{-1}}`}
                className="[&_.katex]:text-[0.94em]"
              />
            </span>
          </div>

          <svg
            viewBox="0 0 380 184"
            role="img"
            aria-label="Simulated visible absorption spectrum across 360 to 820 nm"
            className="mt-1 h-auto w-full select-none"
          >
            <defs>
              <linearGradient id="ch24VisSpectrumBar" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6d28d9" stopOpacity={0.35} />
                <stop offset="12%" stopColor="#7c3aed" />
                <stop offset="28%" stopColor="#2563eb" />
                <stop offset="44%" stopColor="#16a34a" />
                <stop offset="56%" stopColor="#eab308" />
                <stop offset="68%" stopColor="#ea580c" />
                <stop offset="82%" stopColor="#dc2626" />
                <stop offset="100%" stopColor="#991b1b" stopOpacity={0.3} />
              </linearGradient>
            </defs>

            {[400, 500, 600, 700, 800].map((tick) => {
              const tx = nmToX(tick);
              return (
                <g key={tick}>
                  <line x1={tx} y1={yTop} x2={tx} y2={yBase} stroke="var(--diagram-grid)" strokeWidth={1} />
                  <SvgKatex
                    x={tx - 24}
                    y={162}
                    width={48}
                    height={18}
                    tex={String.raw`${tick}\;\mathrm{nm}`}
                    sizeClass="text-[8.8px]"
                    colorClass="text-slate-500 dark:text-slate-400"
                  />
                </g>
              );
            })}

            <line x1={xMin} y1={yTop} x2={xMin} y2={yBase} stroke="var(--diagram-ink-soft)" strokeWidth={1.3} />
            <line x1={xMin} y1={yBase} x2={xMax} y2={yBase} stroke="var(--diagram-ink-soft)" strokeWidth={1.3} />
            <text x={14} y={90} fill="var(--diagram-muted)" fontSize={9.2} fontWeight={600} transform="rotate(-90 14 90)" textAnchor="middle">
              Rel. Absorbance
            </text>

            <rect x={xMin} y={yBase + 2} width={xMax - xMin} height={9} rx={2} fill="url(#ch24VisSpectrumBar)" />

            <path d={spectrumAreaPath} fill={observedHex} fillOpacity={0.22} />
            <path d={spectrumLinePath} fill="none" stroke={observedHex} strokeWidth={2.4} />

            <line
              x1={nmToX(activeLambda)}
              y1={yTop}
              x2={nmToX(activeLambda)}
              y2={yBase}
              stroke="var(--diagram-ink)"
              strokeWidth={1.4}
              strokeDasharray="4 3"
            />
            <SvgKatex
              x={Math.min(xMax - 52, Math.max(xMin, nmToX(activeLambda) - 52))}
              y={5}
              width={104}
              height={20}
              tex={String.raw`\lambda_{\max} = ${activeLambda}\;\mathrm{nm}`}
              sizeClass="text-[9.5px] font-semibold"
            />
          </svg>

          {!isCustom && preset.racahNoteTex && (
            <div className="mt-1 rounded-md border border-emerald-200/80 bg-emerald-50/70 px-2.5 py-1.5 text-[11px] text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200">
              Multi-electron <KatexInline tex={String.raw`d^8`} className="[&_.katex]:text-[0.92em]" /> Racah fit:{' '}
              <KatexInline tex={preset.racahNoteTex} className="[&_.katex]:text-[0.92em]" />
            </div>
          )}
        </div>
      </div>

      {/* 3. Quantum Selection-Rule Intensity Ladder (Compact KaTeX Equations) */}
      <div className="mt-4 rounded-lg border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[12px] font-bold text-slate-800 dark:text-slate-200">
            3. Quantum Selection-Rule Intensity Ladder (
            <KatexInline tex={String.raw`\log_{10}\varepsilon`} className="[&_.katex]:text-[0.9em]" />)
          </p>
          <span
            className={`text-[11px] font-semibold tabular-nums ${
              isCustom ? 'text-blue-700 dark:text-blue-400' : preset.ruleBadgeClass
            }`}
          >
            <KatexInline
              tex={String.raw`\varepsilon \approx ${activeEpsilon.toLocaleString()}\;\mathrm{L\cdot mol^{-1}\cdot cm^{-1}}`}
              className="[&_.katex]:text-[0.88em]"
            />{' '}
            ·{' '}
            <KatexInline
              tex={isCustom ? String.raw`\Delta S = 0,\;\Delta\ell = 0\;(\text{vibronic } O_h)` : preset.ruleEqTex}
              className="[&_.katex]:text-[0.88em]"
            />
          </span>
        </div>

        {/* 4 Compact KaTeX Selection-Rule Regime Cards */}
        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {SELECTION_REGIMES.map((reg) => {
            const isActive = activeRegime === reg.id;
            return (
              <div
                key={reg.id}
                className={`rounded-md border px-2.5 py-1.5 transition ${
                  isActive
                    ? reg.activeClass
                    : 'border-slate-200/80 bg-white/70 dark:border-slate-800 dark:bg-slate-900/50'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-900 dark:text-slate-100">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${reg.dotColor}`} />
                  <KatexInline tex={reg.titleTex} className="[&_.katex]:text-[0.88em]" />
                </div>
                <div className="mt-0.5 text-[10.5px] text-slate-700 dark:text-slate-300">
                  <KatexInline tex={reg.ruleTex} className="[&_.katex]:text-[0.86em]" />
                </div>
                <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                  <KatexInline tex={String.raw`\varepsilon \sim ${reg.rangeTex}`} className="[&_.katex]:text-[0.85em]" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Pure-Geometry Logarithmic Track Bar + Compact KaTeX Tick Row */}
        <div className="mt-2.5">
          <svg
            viewBox="0 0 700 28"
            role="img"
            aria-label="Logarithmic molar absorptivity scale from 10^-2 to 10^5"
            className="h-7 w-full select-none"
          >
            <rect x={epsToX(-2)} y={4} width={epsToX(-1) - epsToX(-2)} height={14} rx={3} fill="var(--diagram-muted)" fillOpacity={0.28} />
            <rect x={epsToX(0.7)} y={4} width={epsToX(1.7) - epsToX(0.7)} height={14} rx={3} fill="var(--diagram-blue)" fillOpacity={0.28} />
            <rect x={epsToX(2.3)} y={4} width={epsToX(3.0) - epsToX(2.3)} height={14} rx={3} fill="var(--diagram-emerald)" fillOpacity={0.28} />
            <rect x={epsToX(3.0)} y={4} width={epsToX(5.0) - epsToX(3.0)} height={14} rx={3} fill="var(--diagram-rose)" fillOpacity={0.24} />

            <line x1={16} y1={22} x2={684} y2={22} stroke="var(--diagram-ink-soft)" strokeWidth={1.3} />
            {[-2, -1, 0, 1, 2, 3, 4, 5].map((exp) => {
              const x = epsToX(exp);
              return <line key={exp} x1={x} y1={18} x2={x} y2={26} stroke="var(--diagram-ink-soft)" strokeWidth={1.2} />;
            })}

            <circle cx={epsToX(logEps)} cy={11} r={6.5} fill={observedHex} stroke="var(--diagram-ink)" strokeWidth={2} />
          </svg>

          <div className="flex items-center justify-between px-1 text-[10.5px] text-slate-500 dark:text-slate-400">
            {[-2, -1, 0, 1, 2, 3, 4, 5].map((exp) => (
              <span key={exp} className="w-8 text-center">
                <KatexInline tex={String.raw`10^{${exp}}`} className="[&_.katex]:text-[0.88em]" />
              </span>
            ))}
          </div>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {isCustom ? (
            <>
              Absorbing <strong>{customInfo.absorbedName.toLowerCase()}</strong> light at{' '}
              <KatexInline tex={String.raw`${customNm}\;\mathrm{nm}`} className="[&_.katex]:text-[0.94em]" /> corresponds to{' '}
              <KatexInline
                tex={String.raw`\Delta E = \dfrac{N_A h c}{\lambda_{\max}} = ${energyKj.toFixed(1)}\;\mathrm{kJ\cdot mol^{-1}}`}
                className="[&_.katex]:text-[0.94em]"
              />
              , transmitting complementary <strong>{customInfo.observedName.toLowerCase()}</strong> light.
            </>
          ) : (
            <>
              <strong className="text-slate-900 dark:text-slate-100">
                <KatexInline tex={preset.formulaTex} className="[&_.katex]:text-[0.94em]" /> (
                <KatexInline tex={preset.configTex} className="[&_.katex]:text-[0.94em]" />):
              </strong>{' '}
              <KatexProse text={preset.noteTex} />
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default function Ch24Visuals({ visualId }: { visualId: ChemistryVisualId }) {
  if (visualId === 'chem-optical-isomers') {
    return <OpticalIsomersVisual />;
  }
  if (visualId === 'chem-lft-jahn-teller') {
    return <LftJahnTellerVisual />;
  }
  if (visualId === 'chem-uvvis-color-selection') {
    return <UvVisColorSelectionVisual />;
  }
  return null;
}
