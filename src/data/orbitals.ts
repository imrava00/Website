export type SubshellId = '1s' | '2s' | '2p' | '3s' | '3p' | '3d' | '4f';

export type OrbitalKind =
  | '1s'
  | '2s'
  | '2pz'
  | '2px'
  | '2py'
  | '3s'
  | '3pz'
  | '3px'
  | '3py'
  | '3dz2'
  | '3dxz'
  | '3dyz'
  | '3dx2y2'
  | '3dxy'
  | '4fz3'
  | '4fxz2'
  | '4fyz2'
  | '4fxyz'
  | '4fz_x2y2'
  | '4fx_x23y2'
  | '4fy_3x2y2';

export interface AtomicOrbitalSpec {
  id: OrbitalKind;
  subshell: SubshellId;
  label: string;
  labelTex: string;
  n: number;
  l: number;
  mlLabel: string;
  mlTex: string;
  radialNodes: number;
  angularNodes: number;
  totalNodes: number;
  radialNodePositionsA0: number[];
  rMaxPlotA0: number;
  radialTex: string;
  angularTex: string;
  cartesianTex: string;
  nodalSurfacesTex: string;
  summary: string;
  angularValue: (theta: number, phi: number) => number;
  radialValue: (rho: number) => number;
}

// Exact normalized hydrogenic radial wavefunctions R_{nl}(rho) in units of a_0^(-3/2), where rho = r / a_0
export function evalRadialRnl(n: number, l: number, rho: number): number {
  if (n === 1 && l === 0) {
    return 2 * Math.exp(-rho);
  }
  if (n === 2 && l === 0) {
    return (1 / Math.SQRT2) * (1 - rho / 2) * Math.exp(-rho / 2);
  }
  if (n === 2 && l === 1) {
    return (1 / (2 * Math.sqrt(6))) * rho * Math.exp(-rho / 2);
  }
  if (n === 3 && l === 0) {
    return (
      (2 / (3 * Math.sqrt(3))) *
      (1 - (2 / 3) * rho + (2 / 27) * rho * rho) *
      Math.exp(-rho / 3)
    );
  }
  if (n === 3 && l === 1) {
    return (8 / (27 * Math.sqrt(6))) * (1 - rho / 6) * rho * Math.exp(-rho / 3);
  }
  if (n === 3 && l === 2) {
    return (4 / (81 * Math.sqrt(30))) * rho * rho * Math.exp(-rho / 3);
  }
  if (n === 4 && l === 3) {
    return (1 / (768 * Math.sqrt(35))) * Math.pow(rho, 3) * Math.exp(-rho / 4);
  }
  return 0;
}

const Y00 = 1 / Math.sqrt(4 * Math.PI);
const P_COEF = Math.sqrt(3 / (4 * Math.PI));
const D_Z2_COEF = Math.sqrt(5 / (16 * Math.PI));
const D_XZ_COEF = Math.sqrt(15 / (4 * Math.PI));
const D_X2Y2_COEF = Math.sqrt(15 / (16 * Math.PI));
const F_Z3_COEF = Math.sqrt(7 / (16 * Math.PI));
const F_XZ2_COEF = Math.sqrt(21 / (32 * Math.PI));
const F_ZX2Y2_COEF = Math.sqrt(105 / (16 * Math.PI));
const F_XYZ_COEF = Math.sqrt(105 / (4 * Math.PI));
const F_X3Y2_COEF = Math.sqrt(35 / (32 * Math.PI));

export const ATOMIC_ORBITALS: AtomicOrbitalSpec[] = [
  {
    id: '1s',
    subshell: '1s',
    label: '1s',
    labelTex: '1s',
    n: 1,
    l: 0,
    mlLabel: '0',
    mlTex: 'm_l = 0',
    radialNodes: 0,
    angularNodes: 0,
    totalNodes: 0,
    radialNodePositionsA0: [],
    rMaxPlotA0: 8,
    radialTex: 'R_{1,0}(r) = 2\\,a_0^{-3/2} e^{-r/a_0}',
    angularTex: 'Y_0^0(\\theta,\\phi) = \\dfrac{1}{\\sqrt{4\\pi}}',
    cartesianTex: '\\psi_{1s} = \\dfrac{1}{\\sqrt{\\pi}\\,a_0^{3/2}} e^{-r/a_0}',
    nodalSurfacesTex: '\\text{None } (0 \\text{ nodes})',
    summary:
      'Spherically symmetric ground-state orbital with finite electron density at the nucleus and a radial distribution maximum at exactly $r = a_0$ (one Bohr radius).',
    angularValue: () => Y00,
    radialValue: (rho) => evalRadialRnl(1, 0, rho),
  },
  {
    id: '2s',
    subshell: '2s',
    label: '2s',
    labelTex: '2s',
    n: 2,
    l: 0,
    mlLabel: '0',
    mlTex: 'm_l = 0',
    radialNodes: 1,
    angularNodes: 0,
    totalNodes: 1,
    radialNodePositionsA0: [2],
    rMaxPlotA0: 14,
    radialTex: 'R_{2,0}(r) = \\dfrac{1}{\\sqrt{2}}\\,a_0^{-3/2}\\left(1 - \\dfrac{r}{2a_0}\\right)e^{-r/(2a_0)}',
    angularTex: 'Y_0^0(\\theta,\\phi) = \\dfrac{1}{\\sqrt{4\\pi}}',
    cartesianTex: '\\psi_{2s} = \\dfrac{1}{4\\sqrt{2\\pi}\\,a_0^{3/2}}\\left(2 - \\dfrac{r}{a_0}\\right)e^{-r/(2a_0)}',
    nodalSurfacesTex: '\\text{1 spherical node at } r = 2a_0',
    summary:
      'Contains an inner core maximum near the nucleus that penetrates inside the $1s$ shell, separated by a spherical node at $r = 2a_0$ where the wavefunction changes sign.',
    angularValue: () => Y00,
    radialValue: (rho) => evalRadialRnl(2, 0, rho),
  },
  {
    id: '2pz',
    subshell: '2p',
    label: '2pz',
    labelTex: '2p_z',
    n: 2,
    l: 1,
    mlLabel: '0',
    mlTex: 'm_l = 0',
    radialNodes: 0,
    angularNodes: 1,
    totalNodes: 1,
    radialNodePositionsA0: [],
    rMaxPlotA0: 14,
    radialTex: 'R_{2,1}(r) = \\dfrac{1}{2\\sqrt{6}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)e^{-r/(2a_0)}',
    angularTex: 'Y_{1,0}(\\theta,\\phi) = \\sqrt{\\dfrac{3}{4\\pi}}\\cos\\theta',
    cartesianTex: '\\psi_{2p_z} = \\dfrac{1}{4\\sqrt{2\\pi}\\,a_0^{5/2}}\\, z\\,e^{-r/(2a_0)}',
    nodalSurfacesTex: '\\text{xy-plane } (z = 0)',
    summary:
      'Dumbbell orbital aligned along the $z$-axis with opposite wavefunction phases ($+$ and $-$) separated by the $xy$ nodal plane through the nucleus.',
    angularValue: (theta) => P_COEF * Math.cos(theta),
    radialValue: (rho) => evalRadialRnl(2, 1, rho),
  },
  {
    id: '2px',
    subshell: '2p',
    label: '2px',
    labelTex: '2p_x',
    n: 2,
    l: 1,
    mlLabel: '±1 (cos φ)',
    mlTex: 'm_l = \\pm 1\\;(\\cos\\phi)',
    radialNodes: 0,
    angularNodes: 1,
    totalNodes: 1,
    radialNodePositionsA0: [],
    rMaxPlotA0: 14,
    radialTex: 'R_{2,1}(r) = \\dfrac{1}{2\\sqrt{6}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)e^{-r/(2a_0)}',
    angularTex: 'p_x(\\theta,\\phi) = \\sqrt{\\dfrac{3}{4\\pi}}\\sin\\theta\\cos\\phi',
    cartesianTex: '\\psi_{2p_x} = \\dfrac{1}{4\\sqrt{2\\pi}\\,a_0^{5/2}}\\, x\\,e^{-r/(2a_0)}',
    nodalSurfacesTex: '\\text{yz-plane } (x = 0)',
    summary:
      'Real linear combination $\\dfrac{1}{\\sqrt{2}}(\\psi_{2,1,-1} - \\psi_{2,1,+1})$ directed along the $x$-axis, essential for directional $\\sigma$ and $\\pi$ bonding.',
    angularValue: (theta, phi) => P_COEF * Math.sin(theta) * Math.cos(phi),
    radialValue: (rho) => evalRadialRnl(2, 1, rho),
  },
  {
    id: '2py',
    subshell: '2p',
    label: '2py',
    labelTex: '2p_y',
    n: 2,
    l: 1,
    mlLabel: '±1 (sin φ)',
    mlTex: 'm_l = \\pm 1\\;(\\sin\\phi)',
    radialNodes: 0,
    angularNodes: 1,
    totalNodes: 1,
    radialNodePositionsA0: [],
    rMaxPlotA0: 14,
    radialTex: 'R_{2,1}(r) = \\dfrac{1}{2\\sqrt{6}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)e^{-r/(2a_0)}',
    angularTex: 'p_y(\\theta,\\phi) = \\sqrt{\\dfrac{3}{4\\pi}}\\sin\\theta\\sin\\phi',
    cartesianTex: '\\psi_{2p_y} = \\dfrac{1}{4\\sqrt{2\\pi}\\,a_0^{5/2}}\\, y\\,e^{-r/(2a_0)}',
    nodalSurfacesTex: '\\text{xz-plane } (y = 0)',
    summary:
      'Real linear combination $\\dfrac{i}{\\sqrt{2}}(\\psi_{2,1,-1} + \\psi_{2,1,+1})$ orthogonal to $2p_x$ and $2p_z$, bisecting the $y$-axis.',
    angularValue: (theta, phi) => P_COEF * Math.sin(theta) * Math.sin(phi),
    radialValue: (rho) => evalRadialRnl(2, 1, rho),
  },
  {
    id: '3s',
    subshell: '3s',
    label: '3s',
    labelTex: '3s',
    n: 3,
    l: 0,
    mlLabel: '0',
    mlTex: 'm_l = 0',
    radialNodes: 2,
    angularNodes: 0,
    totalNodes: 2,
    radialNodePositionsA0: [1.9019, 7.0981],
    rMaxPlotA0: 24,
    radialTex: 'R_{3,0}(r) = \\dfrac{2}{3\\sqrt{3}}\\,a_0^{-3/2}\\left(1 - \\dfrac{2r}{3a_0} + \\dfrac{2r^2}{27a_0^2}\\right)e^{-r/(3a_0)}',
    angularTex: 'Y_0^0(\\theta,\\phi) = \\dfrac{1}{\\sqrt{4\\pi}}',
    cartesianTex: '\\psi_{3s} = \\dfrac{1}{81\\sqrt{3\\pi}\\,a_0^{3/2}}\\left(27 - \\dfrac{18r}{a_0} + \\dfrac{2r^2}{a_0^2}\\right)e^{-r/(3a_0)}',
    nodalSurfacesTex: '\\text{2 spherical nodes at } r = (9 \\pm 3\\sqrt{3})a_0 \\approx 1.90a_0,\\; 7.10a_0',
    summary:
      'Third-shell spherically symmetric orbital exhibiting two concentric radial nodes and strong inner-shell penetration relative to $3p$ and $3d$.',
    angularValue: () => Y00,
    radialValue: (rho) => evalRadialRnl(3, 0, rho),
  },
  {
    id: '3pz',
    subshell: '3p',
    label: '3pz',
    labelTex: '3p_z',
    n: 3,
    l: 1,
    mlLabel: '0',
    mlTex: 'm_l = 0',
    radialNodes: 1,
    angularNodes: 1,
    totalNodes: 2,
    radialNodePositionsA0: [6],
    rMaxPlotA0: 24,
    radialTex: 'R_{3,1}(r) = \\dfrac{8}{27\\sqrt{6}}\\,a_0^{-3/2}\\left(1 - \\dfrac{r}{6a_0}\\right)\\left(\\dfrac{r}{a_0}\\right)e^{-r/(3a_0)}',
    angularTex: 'Y_{1,0}(\\theta,\\phi) = \\sqrt{\\dfrac{3}{4\\pi}}\\cos\\theta',
    cartesianTex: '\\psi_{3p_z} = \\dfrac{\\sqrt{2}}{81\\sqrt{\\pi}\\,a_0^{5/2}}\\left(6 - \\dfrac{r}{a_0}\\right)z\\,e^{-r/(3a_0)}',
    nodalSurfacesTex: '\\text{xy-plane } (z = 0) \\text{ and spherical node at } r = 6a_0',
    summary:
      'Shares the angular symmetry of $2p_z$ while introducing a concentric spherical radial node at $r = 6a_0$ that reverses the phase between inner and outer lobes.',
    angularValue: (theta) => P_COEF * Math.cos(theta),
    radialValue: (rho) => evalRadialRnl(3, 1, rho),
  },
  {
    id: '3px',
    subshell: '3p',
    label: '3px',
    labelTex: '3p_x',
    n: 3,
    l: 1,
    mlLabel: '±1 (cos φ)',
    mlTex: 'm_l = \\pm 1\\;(\\cos\\phi)',
    radialNodes: 1,
    angularNodes: 1,
    totalNodes: 2,
    radialNodePositionsA0: [6],
    rMaxPlotA0: 24,
    radialTex: 'R_{3,1}(r) = \\dfrac{8}{27\\sqrt{6}}\\,a_0^{-3/2}\\left(1 - \\dfrac{r}{6a_0}\\right)\\left(\\dfrac{r}{a_0}\\right)e^{-r/(3a_0)}',
    angularTex: 'p_x(\\theta,\\phi) = \\sqrt{\\dfrac{3}{4\\pi}}\\sin\\theta\\cos\\phi',
    cartesianTex: '\\psi_{3p_x} = \\dfrac{\\sqrt{2}}{81\\sqrt{\\pi}\\,a_0^{5/2}}\\left(6 - \\dfrac{r}{a_0}\\right)x\\,e^{-r/(3a_0)}',
    nodalSurfacesTex: '\\text{yz-plane } (x = 0) \\text{ and spherical node at } r = 6a_0',
    summary:
      'Directed along the $x$-axis with both an angular nodal plane ($x = 0$) and a spherical radial node ($r = 6a_0$).',
    angularValue: (theta, phi) => P_COEF * Math.sin(theta) * Math.cos(phi),
    radialValue: (rho) => evalRadialRnl(3, 1, rho),
  },
  {
    id: '3py',
    subshell: '3p',
    label: '3py',
    labelTex: '3p_y',
    n: 3,
    l: 1,
    mlLabel: '±1 (sin φ)',
    mlTex: 'm_l = \\pm 1\\;(\\sin\\phi)',
    radialNodes: 1,
    angularNodes: 1,
    totalNodes: 2,
    radialNodePositionsA0: [6],
    rMaxPlotA0: 24,
    radialTex: 'R_{3,1}(r) = \\dfrac{8}{27\\sqrt{6}}\\,a_0^{-3/2}\\left(1 - \\dfrac{r}{6a_0}\\right)\\left(\\dfrac{r}{a_0}\\right)e^{-r/(3a_0)}',
    angularTex: 'p_y(\\theta,\\phi) = \\sqrt{\\dfrac{3}{4\\pi}}\\sin\\theta\\sin\\phi',
    cartesianTex: '\\psi_{3p_y} = \\dfrac{\\sqrt{2}}{81\\sqrt{\\pi}\\,a_0^{5/2}}\\left(6 - \\dfrac{r}{a_0}\\right)y\\,e^{-r/(3a_0)}',
    nodalSurfacesTex: '\\text{xz-plane } (y = 0) \\text{ and spherical node at } r = 6a_0',
    summary:
      'Directed along the $y$-axis with one angular nodal plane ($y = 0$) and one spherical radial node ($r = 6a_0$).',
    angularValue: (theta, phi) => P_COEF * Math.sin(theta) * Math.sin(phi),
    radialValue: (rho) => evalRadialRnl(3, 1, rho),
  },
  {
    id: '3dz2',
    subshell: '3d',
    label: '3dz²',
    labelTex: '3d_{z^2}',
    n: 3,
    l: 2,
    mlLabel: '0',
    mlTex: 'm_l = 0',
    radialNodes: 0,
    angularNodes: 2,
    totalNodes: 2,
    radialNodePositionsA0: [],
    rMaxPlotA0: 24,
    radialTex: 'R_{3,2}(r) = \\dfrac{4}{81\\sqrt{30}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)^2 e^{-r/(3a_0)}',
    angularTex: 'Y_{2,0}(\\theta,\\phi) = \\sqrt{\\dfrac{5}{16\\pi}}(3\\cos^2\\theta - 1)',
    cartesianTex: '\\psi_{3d_{z^2}} = \\dfrac{1}{81\\sqrt{6\\pi}\\,a_0^{7/2}}(2z^2 - x^2 - y^2)e^{-r/(3a_0)}',
    nodalSurfacesTex: '\\text{Two cones at } \\theta = 54.7^\\circ \\text{ and } 125.3^\\circ\\;(3\\cos^2\\theta = 1)',
    summary:
      'Axial $e_g$ orbital featuring two primary positive lobes along $\\pm z$ and a negative equatorial torus in the $xy$-plane.',
    angularValue: (theta) => D_Z2_COEF * (3 * Math.cos(theta) * Math.cos(theta) - 1),
    radialValue: (rho) => evalRadialRnl(3, 2, rho),
  },
  {
    id: '3dxz',
    subshell: '3d',
    label: '3dxz',
    labelTex: '3d_{xz}',
    n: 3,
    l: 2,
    mlLabel: '±1 (cos φ)',
    mlTex: 'm_l = \\pm 1\\;(\\cos\\phi)',
    radialNodes: 0,
    angularNodes: 2,
    totalNodes: 2,
    radialNodePositionsA0: [],
    rMaxPlotA0: 24,
    radialTex: 'R_{3,2}(r) = \\dfrac{4}{81\\sqrt{30}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)^2 e^{-r/(3a_0)}',
    angularTex: 'd_{xz}(\\theta,\\phi) = \\sqrt{\\dfrac{15}{4\\pi}}\\sin\\theta\\cos\\theta\\cos\\phi',
    cartesianTex: '\\psi_{3d_{xz}} = \\dfrac{\\sqrt{2}}{81\\sqrt{\\pi}\\,a_0^{7/2}}\\,xz\\,e^{-r/(3a_0)}',
    nodalSurfacesTex: '\\text{Planes } x = 0 \\text{ and } z = 0',
    summary:
      'Cloverleaf $t_{2g}$ orbital lying in the $xz$-plane with four lobes bisecting the $x$ and $z$ axes; crucial for $\\pi$-backbonding to ligands.',
    angularValue: (theta, phi) => D_XZ_COEF * Math.sin(theta) * Math.cos(theta) * Math.cos(phi),
    radialValue: (rho) => evalRadialRnl(3, 2, rho),
  },
  {
    id: '3dyz',
    subshell: '3d',
    label: '3dyz',
    labelTex: '3d_{yz}',
    n: 3,
    l: 2,
    mlLabel: '±1 (sin φ)',
    mlTex: 'm_l = \\pm 1\\;(\\sin\\phi)',
    radialNodes: 0,
    angularNodes: 2,
    totalNodes: 2,
    radialNodePositionsA0: [],
    rMaxPlotA0: 24,
    radialTex: 'R_{3,2}(r) = \\dfrac{4}{81\\sqrt{30}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)^2 e^{-r/(3a_0)}',
    angularTex: 'd_{yz}(\\theta,\\phi) = \\sqrt{\\dfrac{15}{4\\pi}}\\sin\\theta\\cos\\theta\\sin\\phi',
    cartesianTex: '\\psi_{3d_{yz}} = \\dfrac{\\sqrt{2}}{81\\sqrt{\\pi}\\,a_0^{7/2}}\\,yz\\,e^{-r/(3a_0)}',
    nodalSurfacesTex: '\\text{Planes } y = 0 \\text{ and } z = 0',
    summary:
      'Cloverleaf $t_{2g}$ orbital lying in the $yz$-plane with alternating signs across the $y = 0$ and $z = 0$ nodal planes.',
    angularValue: (theta, phi) => D_XZ_COEF * Math.sin(theta) * Math.cos(theta) * Math.sin(phi),
    radialValue: (rho) => evalRadialRnl(3, 2, rho),
  },
  {
    id: '3dx2y2',
    subshell: '3d',
    label: '3dx²−y²',
    labelTex: '3d_{x^2-y^2}',
    n: 3,
    l: 2,
    mlLabel: '±2 (cos 2φ)',
    mlTex: 'm_l = \\pm 2\\;(\\cos 2\\phi)',
    radialNodes: 0,
    angularNodes: 2,
    totalNodes: 2,
    radialNodePositionsA0: [],
    rMaxPlotA0: 24,
    radialTex: 'R_{3,2}(r) = \\dfrac{4}{81\\sqrt{30}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)^2 e^{-r/(3a_0)}',
    angularTex: 'd_{x^2-y^2}(\\theta,\\phi) = \\sqrt{\\dfrac{15}{16\\pi}}\\sin^2\\theta\\cos(2\\phi)',
    cartesianTex: '\\psi_{3d_{x^2-y^2}} = \\dfrac{1}{81\\sqrt{2\\pi}\\,a_0^{7/2}}(x^2 - y^2)e^{-r/(3a_0)}',
    nodalSurfacesTex: '\\text{Diagonal planes } x = y \\text{ and } x = -y',
    summary:
      'Planar $e_g$ orbital pointing directly along the $\\pm x$ and $\\pm y$ axes; experiences maximum antibonding destabilization in octahedral and square-planar fields.',
    angularValue: (theta, phi) =>
      D_X2Y2_COEF * Math.sin(theta) * Math.sin(theta) * Math.cos(2 * phi),
    radialValue: (rho) => evalRadialRnl(3, 2, rho),
  },
  {
    id: '3dxy',
    subshell: '3d',
    label: '3dxy',
    labelTex: '3d_{xy}',
    n: 3,
    l: 2,
    mlLabel: '±2 (sin 2φ)',
    mlTex: 'm_l = \\pm 2\\;(\\sin 2\\phi)',
    radialNodes: 0,
    angularNodes: 2,
    totalNodes: 2,
    radialNodePositionsA0: [],
    rMaxPlotA0: 24,
    radialTex: 'R_{3,2}(r) = \\dfrac{4}{81\\sqrt{30}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)^2 e^{-r/(3a_0)}',
    angularTex: 'd_{xy}(\\theta,\\phi) = \\sqrt{\\dfrac{15}{16\\pi}}\\sin^2\\theta\\sin(2\\phi)',
    cartesianTex: '\\psi_{3d_{xy}} = \\dfrac{\\sqrt{2}}{81\\sqrt{\\pi}\\,a_0^{7/2}}\\,xy\\,e^{-r/(3a_0)}',
    nodalSurfacesTex: '\\text{Planes } x = 0 \\text{ and } y = 0',
    summary:
      'In-plane $t_{2g}$ orbital rotated $45^\\circ$ from $3d_{x^2-y^2}$ so its four lobes sit strictly between the coordinate axes.',
    angularValue: (theta, phi) =>
      D_X2Y2_COEF * Math.sin(theta) * Math.sin(theta) * Math.sin(2 * phi),
    radialValue: (rho) => evalRadialRnl(3, 2, rho),
  },
  {
    id: '4fz3',
    subshell: '4f',
    label: '4fz³',
    labelTex: '4f_{z^3}',
    n: 4,
    l: 3,
    mlLabel: '0',
    mlTex: 'm_l = 0',
    radialNodes: 0,
    angularNodes: 3,
    totalNodes: 3,
    radialNodePositionsA0: [],
    rMaxPlotA0: 34,
    radialTex: 'R_{4,3}(r) = \\dfrac{1}{768\\sqrt{35}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)^3 e^{-r/(4a_0)}',
    angularTex: 'Y_{3,0}(\\theta,\\phi) = \\sqrt{\\dfrac{7}{16\\pi}}(5\\cos^3\\theta - 3\\cos\\theta)',
    cartesianTex: '\\psi_{4f_{z^3}} \\propto z(2z^2 - 3x^2 - 3y^2)\\,e^{-r/(4a_0)}',
    nodalSurfacesTex: '\\text{Plane } z = 0 \\text{ and two cones at } \\cos\\theta = \\pm\\sqrt{3/5}',
    summary:
      'Axial general-set $4f$ orbital with two primary polar lobes along $\\pm z$ surrounded by two stacked equatorial rings of opposite phase.',
    angularValue: (theta) => {
      const c = Math.cos(theta);
      return F_Z3_COEF * (5 * c * c * c - 3 * c);
    },
    radialValue: (rho) => evalRadialRnl(4, 3, rho),
  },
  {
    id: '4fxz2',
    subshell: '4f',
    label: '4fxz²',
    labelTex: '4f_{xz^2}',
    n: 4,
    l: 3,
    mlLabel: '±1 (cos φ)',
    mlTex: 'm_l = \\pm 1\\;(\\cos\\phi)',
    radialNodes: 0,
    angularNodes: 3,
    totalNodes: 3,
    radialNodePositionsA0: [],
    rMaxPlotA0: 34,
    radialTex: 'R_{4,3}(r) = \\dfrac{1}{768\\sqrt{35}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)^3 e^{-r/(4a_0)}',
    angularTex: 'f_{xz^2}(\\theta,\\phi) = \\sqrt{\\dfrac{21}{32\\pi}}\\sin\\theta(5\\cos^2\\theta - 1)\\cos\\phi',
    cartesianTex: '\\psi_{4f_{xz^2}} \\propto x(4z^2 - x^2 - y^2)\\,e^{-r/(4a_0)}',
    nodalSurfacesTex: '\\text{Plane } x = 0 \\text{ and cone } 5\\cos^2\\theta = 1',
    summary:
      'Six-lobed general-set $f$ orbital symmetric about the $xz$-plane with three angular nodal surfaces.',
    angularValue: (theta, phi) => {
      const c = Math.cos(theta);
      return F_XZ2_COEF * Math.sin(theta) * (5 * c * c - 1) * Math.cos(phi);
    },
    radialValue: (rho) => evalRadialRnl(4, 3, rho),
  },
  {
    id: '4fyz2',
    subshell: '4f',
    label: '4fyz²',
    labelTex: '4f_{yz^2}',
    n: 4,
    l: 3,
    mlLabel: '±1 (sin φ)',
    mlTex: 'm_l = \\pm 1\\;(\\sin\\phi)',
    radialNodes: 0,
    angularNodes: 3,
    totalNodes: 3,
    radialNodePositionsA0: [],
    rMaxPlotA0: 34,
    radialTex: 'R_{4,3}(r) = \\dfrac{1}{768\\sqrt{35}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)^3 e^{-r/(4a_0)}',
    angularTex: 'f_{yz^2}(\\theta,\\phi) = \\sqrt{\\dfrac{21}{32\\pi}}\\sin\\theta(5\\cos^2\\theta - 1)\\sin\\phi',
    cartesianTex: '\\psi_{4f_{yz^2}} \\propto y(4z^2 - x^2 - y^2)\\,e^{-r/(4a_0)}',
    nodalSurfacesTex: '\\text{Plane } y = 0 \\text{ and cone } 5\\cos^2\\theta = 1',
    summary:
      'Orthogonal $90^\\circ$ partner to $4f_{xz^2}$ lying across the $yz$-plane.',
    angularValue: (theta, phi) => {
      const c = Math.cos(theta);
      return F_XZ2_COEF * Math.sin(theta) * (5 * c * c - 1) * Math.sin(phi);
    },
    radialValue: (rho) => evalRadialRnl(4, 3, rho),
  },
  {
    id: '4fxyz',
    subshell: '4f',
    label: '4fxyz',
    labelTex: '4f_{xyz}',
    n: 4,
    l: 3,
    mlLabel: '±2 (sin 2φ)',
    mlTex: 'm_l = \\pm 2\\;(\\sin 2\\phi)',
    radialNodes: 0,
    angularNodes: 3,
    totalNodes: 3,
    radialNodePositionsA0: [],
    rMaxPlotA0: 34,
    radialTex: 'R_{4,3}(r) = \\dfrac{1}{768\\sqrt{35}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)^3 e^{-r/(4a_0)}',
    angularTex: 'f_{xyz}(\\theta,\\phi) = \\sqrt{\\dfrac{105}{16\\pi}}\\sin^2\\theta\\cos\\theta\\sin(2\\phi)',
    cartesianTex: '\\psi_{4f_{xyz}} \\propto xyz\\,e^{-r/(4a_0)}',
    nodalSurfacesTex: '\\text{Coordinate planes } x = 0,\\; y = 0,\\; z = 0',
    summary:
      'Cubic-set $4f$ orbital with eight alternating-phase lobes occupying the eight octants of Cartesian space, avoiding all three coordinate axes.',
    angularValue: (theta, phi) =>
      (F_XYZ_COEF * 0.5) * Math.sin(theta) * Math.sin(theta) * Math.cos(theta) * Math.sin(2 * phi),
    radialValue: (rho) => evalRadialRnl(4, 3, rho),
  },
  {
    id: '4fz_x2y2',
    subshell: '4f',
    label: '4fz(x²−y²)',
    labelTex: '4f_{z(x^2-y^2)}',
    n: 4,
    l: 3,
    mlLabel: '±2 (cos 2φ)',
    mlTex: 'm_l = \\pm 2\\;(\\cos 2\\phi)',
    radialNodes: 0,
    angularNodes: 3,
    totalNodes: 3,
    radialNodePositionsA0: [],
    rMaxPlotA0: 34,
    radialTex: 'R_{4,3}(r) = \\dfrac{1}{768\\sqrt{35}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)^3 e^{-r/(4a_0)}',
    angularTex: 'f_{z(x^2-y^2)}(\\theta,\\phi) = \\sqrt{\\dfrac{105}{16\\pi}}\\sin^2\\theta\\cos\\theta\\cos(2\\phi)',
    cartesianTex: '\\psi_{4f_{z(x^2-y^2)}} \\propto z(x^2 - y^2)\\,e^{-r/(4a_0)}',
    nodalSurfacesTex: '\\text{Planes } z = 0,\\; x = y,\\; x = -y',
    summary:
      'Eight-lobed orbital rotated $45^\\circ$ about the $z$-axis relative to $4f_{xyz}$, placing lobes in the $xz$ and $yz$ planes.',
    angularValue: (theta, phi) =>
      F_ZX2Y2_COEF * Math.sin(theta) * Math.sin(theta) * Math.cos(theta) * Math.cos(2 * phi),
    radialValue: (rho) => evalRadialRnl(4, 3, rho),
  },
  {
    id: '4fx_x23y2',
    subshell: '4f',
    label: '4fx(x²−3y²)',
    labelTex: '4f_{x(x^2-3y^2)}',
    n: 4,
    l: 3,
    mlLabel: '±3 (cos 3φ)',
    mlTex: 'm_l = \\pm 3\\;(\\cos 3\\phi)',
    radialNodes: 0,
    angularNodes: 3,
    totalNodes: 3,
    radialNodePositionsA0: [],
    rMaxPlotA0: 34,
    radialTex: 'R_{4,3}(r) = \\dfrac{1}{768\\sqrt{35}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)^3 e^{-r/(4a_0)}',
    angularTex: 'f_{x(x^2-3y^2)}(\\theta,\\phi) = \\sqrt{\\dfrac{35}{32\\pi}}\\sin^3\\theta\\cos(3\\phi)',
    cartesianTex: '\\psi_{4f_{x(x^2-3y^2)}} \\propto x(x^2 - 3y^2)\\,e^{-r/(4a_0)}',
    nodalSurfacesTex: '\\text{Three vertical planes at } \\phi = 30^\\circ, 90^\\circ, 150^\\circ',
    summary:
      'Planar six-fold rosette in the $xy$-plane with alternating signs separated by three intersecting vertical nodal planes.',
    angularValue: (theta, phi) =>
      F_X3Y2_COEF * Math.pow(Math.sin(theta), 3) * Math.cos(3 * phi),
    radialValue: (rho) => evalRadialRnl(4, 3, rho),
  },
  {
    id: '4fy_3x2y2',
    subshell: '4f',
    label: '4fy(3x²−y²)',
    labelTex: '4f_{y(3x^2-y^2)}',
    n: 4,
    l: 3,
    mlLabel: '±3 (sin 3φ)',
    mlTex: 'm_l = \\pm 3\\;(\\sin 3\\phi)',
    radialNodes: 0,
    angularNodes: 3,
    totalNodes: 3,
    radialNodePositionsA0: [],
    rMaxPlotA0: 34,
    radialTex: 'R_{4,3}(r) = \\dfrac{1}{768\\sqrt{35}}\\,a_0^{-3/2}\\left(\\dfrac{r}{a_0}\\right)^3 e^{-r/(4a_0)}',
    angularTex: 'f_{y(3x^2-y^2)}(\\theta,\\phi) = \\sqrt{\\dfrac{35}{32\\pi}}\\sin^3\\theta\\sin(3\\phi)',
    cartesianTex: '\\psi_{4f_{y(3x^2-y^2)}} \\propto y(3x^2 - y^2)\\,e^{-r/(4a_0)}',
    nodalSurfacesTex: '\\text{Three vertical planes at } \\phi = 0^\\circ, 60^\\circ, 120^\\circ',
    summary:
      'Six-fold equatorial rosette rotated $30^\\circ$ in azimuth relative to $4f_{x(x^2-3y^2)}$.',
    angularValue: (theta, phi) =>
      F_X3Y2_COEF * Math.pow(Math.sin(theta), 3) * Math.sin(3 * phi),
    radialValue: (rho) => evalRadialRnl(4, 3, rho),
  },
];

export const SUBSHELL_ORDER: SubshellId[] = ['1s', '2s', '2p', '3s', '3p', '3d', '4f'];

/** Exact hydrogenic expectation value <r> in units of a_0 */
export function getMeanRadiusA0(n: number, l: number): number {
  return 0.5 * (3 * n * n - l * (l + 1));
}

/** Exact hydrogenic wavefunction psi_{n,l,m_l}(x, y, z) in units of a_0^(-3/2) */
export function evalPsiCartesian(
  orbital: AtomicOrbitalSpec,
  xA0: number,
  yA0: number,
  zA0: number
): number {
  const r = Math.sqrt(xA0 * xA0 + yA0 * yA0 + zA0 * zA0);
  const radial = orbital.radialValue(r);
  if (r < 1e-8) {
    return orbital.l === 0 ? radial * Y00 : 0;
  }
  const cosTheta = Math.max(-1, Math.min(1, zA0 / r));
  const theta = Math.acos(cosTheta);
  const phi = Math.atan2(yA0, xA0);
  return radial * orbital.angularValue(theta, phi);
}

/** Cumulative probability P(r <= rTarget) = integral_0^{rTarget} r^2 R_{n,l}^2(r) dr */
export function computeEnclosedProbability(
  orbital: AtomicOrbitalSpec,
  rTargetA0: number,
  steps = 240
): number {
  if (rTargetA0 <= 0) return 0;
  const dr = rTargetA0 / steps;
  let sum = 0;
  for (let i = 0; i <= steps; i++) {
    const r = i * dr;
    const rnl = orbital.radialValue(r);
    const val = r * r * rnl * rnl;
    const weight = i === 0 || i === steps ? 0.5 : 1;
    sum += weight * val * dr;
  }
  return Math.max(0, Math.min(1, sum));
}

