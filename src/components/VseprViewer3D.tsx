import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import {
  ATOMS,
  VSEPR_SPECS,
  computeNetDipoleVector,
  type AtomAppearance,
  type VseprClassId,
} from '../data/vsepr';
import { KatexInline } from './KatexInline';
import {
  createContactShadowTexture,
  createThreeSceneContext,
  disposeObjectTree,
} from '../utils/threeHelpers';

export interface VseprBondSite {
  atom: AtomAppearance;
  bondOrder: 1 | 2 | 3;
}

interface VseprViewer3DProps {
  vseprId: VseprClassId;
  centralAtom: AtomAppearance;
  outerBonds: VseprBondSite[];
  angleDegrees?: number;
  formulaTex: string;
  formulaAriaLabel: string;
}

const UP_VEC = new THREE.Vector3(0, 1, 0);
const _dirVec = new THREE.Vector3();
const _quat = new THREE.Quaternion();

interface DomainLayout {
  bondVectors: THREE.Vector3[];
  lonePairVectors: THREE.Vector3[];
  polyhedronVectors: THREE.Vector3[];
  polyhedronEdges: Array<[number, number]>;
}

function getDomainLayout(vseprId: VseprClassId, angleDegrees?: number): DomainLayout {
  const d = 1.9;
  const lpDist = 1.45;

  if (vseprId === 'AX2') {
    if (angleDegrees !== undefined && angleDegrees < 179.9) {
      const half = (angleDegrees * Math.PI) / 360;
      const bv = [
        new THREE.Vector3(-d * Math.sin(half), -d * Math.cos(half), 0),
        new THREE.Vector3(d * Math.sin(half), -d * Math.cos(half), 0),
      ];
      return { bondVectors: bv, lonePairVectors: [], polyhedronVectors: bv, polyhedronEdges: [[0, 1]] };
    }
    const bv = [new THREE.Vector3(-d, 0, 0), new THREE.Vector3(d, 0, 0)];
    return { bondVectors: bv, lonePairVectors: [], polyhedronVectors: bv, polyhedronEdges: [[0, 1]] };
  }

  if (vseprId === 'AX3') {
    if (angleDegrees !== undefined && angleDegrees < 119.9) {
      const alpha = (angleDegrees * Math.PI) / 180;
      const sinPhi = Math.min(0.99, (2 / Math.sqrt(3)) * Math.sin(alpha / 2));
      const cosPhi = Math.sqrt(1 - sinPhi * sinPhi);
      const bv = [0, 1, 2].map((i) => {
        const a = (i * 2 * Math.PI) / 3;
        return new THREE.Vector3(d * sinPhi * Math.cos(a), -d * cosPhi, d * sinPhi * Math.sin(a));
      });
      return {
        bondVectors: bv,
        lonePairVectors: [],
        polyhedronVectors: bv,
        polyhedronEdges: [[0, 1], [1, 2], [2, 0]],
      };
    }
    const bv = [0, 1, 2].map((i) => {
      const a = (i * 2 * Math.PI) / 3 + Math.PI / 6;
      return new THREE.Vector3(d * Math.cos(a), d * Math.sin(a), 0);
    });
    return {
      bondVectors: bv,
      lonePairVectors: [],
      polyhedronVectors: bv,
      polyhedronEdges: [[0, 1], [1, 2], [2, 0]],
    };
  }

  if (vseprId === 'AX2E') {
    const alpha = ((angleDegrees ?? 119) * Math.PI) / 180;
    const half = alpha / 2;
    const bv = [
      new THREE.Vector3(-d * Math.sin(half), -d * Math.cos(half), 0),
      new THREE.Vector3(d * Math.sin(half), -d * Math.cos(half), 0),
    ];
    const lp = [new THREE.Vector3(0, lpDist, 0)];
    const pv = [bv[0], bv[1], new THREE.Vector3(0, d, 0)];
    return {
      bondVectors: bv,
      lonePairVectors: lp,
      polyhedronVectors: pv,
      polyhedronEdges: [[0, 1], [1, 2], [2, 0]],
    };
  }

  if (vseprId === 'AX4') {
    const s = d / Math.sqrt(3);
    const bv = [
      new THREE.Vector3(s, s, s),
      new THREE.Vector3(s, -s, -s),
      new THREE.Vector3(-s, s, -s),
      new THREE.Vector3(-s, -s, s),
    ];
    return {
      bondVectors: bv,
      lonePairVectors: [],
      polyhedronVectors: bv,
      polyhedronEdges: [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]],
    };
  }

  if (vseprId === 'AX3E') {
    const alpha = ((angleDegrees ?? 107) * Math.PI) / 180;
    const sinPhi = Math.min(0.99, (2 / Math.sqrt(3)) * Math.sin(alpha / 2));
    const cosPhi = Math.sqrt(1 - sinPhi * sinPhi);
    const bv = [0, 1, 2].map((i) => {
      const a = (i * 2 * Math.PI) / 3;
      return new THREE.Vector3(d * sinPhi * Math.cos(a), -d * cosPhi, d * sinPhi * Math.sin(a));
    });
    const lp = [new THREE.Vector3(0, lpDist, 0)];
    const pv = [...bv, new THREE.Vector3(0, d, 0)];
    return {
      bondVectors: bv,
      lonePairVectors: lp,
      polyhedronVectors: pv,
      polyhedronEdges: [[0, 1], [1, 2], [2, 0], [0, 3], [1, 3], [2, 3]],
    };
  }

  if (vseprId === 'AX2E2') {
    const alpha = ((angleDegrees ?? 104.5) * Math.PI) / 180;
    const half = alpha / 2;
    const bv = [
      new THREE.Vector3(-d * Math.sin(half), -d * Math.cos(half), 0),
      new THREE.Vector3(d * Math.sin(half), -d * Math.cos(half), 0),
    ];
    const lpHalf = (111 * Math.PI) / 360;
    const lp = [
      new THREE.Vector3(0, lpDist * Math.cos(lpHalf), lpDist * Math.sin(lpHalf)),
      new THREE.Vector3(0, lpDist * Math.cos(lpHalf), -lpDist * Math.sin(lpHalf)),
    ];
    const pv = [
      bv[0],
      bv[1],
      new THREE.Vector3(0, d * Math.cos(lpHalf), d * Math.sin(lpHalf)),
      new THREE.Vector3(0, d * Math.cos(lpHalf), -d * Math.sin(lpHalf)),
    ];
    return {
      bondVectors: bv,
      lonePairVectors: lp,
      polyhedronVectors: pv,
      polyhedronEdges: [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]],
    };
  }

  if (vseprId === 'AX5') {
    const bv = [
      new THREE.Vector3(0, d, 0),
      new THREE.Vector3(0, -d, 0),
      new THREE.Vector3(d, 0, 0),
      new THREE.Vector3(-d * 0.5, 0, d * Math.sqrt(3) * 0.5),
      new THREE.Vector3(-d * 0.5, 0, -d * Math.sqrt(3) * 0.5),
    ];
    return {
      bondVectors: bv,
      lonePairVectors: [],
      polyhedronVectors: bv,
      polyhedronEdges: [
        [0, 2], [0, 3], [0, 4],
        [1, 2], [1, 3], [1, 4],
        [2, 3], [3, 4], [4, 2],
      ],
    };
  }

  if (vseprId === 'AX4E') {
    const eqAngle = ((angleDegrees ?? 101.6) * Math.PI) / 180;
    const eqHalf = eqAngle / 2;
    const axTilt = (3.45 * Math.PI) / 180;
    const bv = [
      new THREE.Vector3(0, d * Math.cos(axTilt), -d * Math.sin(axTilt)),
      new THREE.Vector3(0, -d * Math.cos(axTilt), -d * Math.sin(axTilt)),
      new THREE.Vector3(d * Math.sin(eqHalf), 0, -d * Math.cos(eqHalf)),
      new THREE.Vector3(-d * Math.sin(eqHalf), 0, -d * Math.cos(eqHalf)),
    ];
    const lp = [new THREE.Vector3(0, 0, lpDist)];
    const pv = [...bv, new THREE.Vector3(0, 0, d)];
    return {
      bondVectors: bv,
      lonePairVectors: lp,
      polyhedronVectors: pv,
      polyhedronEdges: [
        [0, 2], [0, 3], [0, 4],
        [1, 2], [1, 3], [1, 4],
        [2, 3], [3, 4], [4, 2],
      ],
    };
  }

  if (vseprId === 'AX3E2') {
    const axAngle = ((angleDegrees ?? 87.5) * Math.PI) / 180;
    const bv = [
      new THREE.Vector3(0, 0, -d),
      new THREE.Vector3(0, d * Math.sin(axAngle), -d * Math.cos(axAngle)),
      new THREE.Vector3(0, -d * Math.sin(axAngle), -d * Math.cos(axAngle)),
    ];
    const lp = [
      new THREE.Vector3(lpDist * Math.sin(Math.PI / 3), 0, lpDist * Math.cos(Math.PI / 3)),
      new THREE.Vector3(-lpDist * Math.sin(Math.PI / 3), 0, lpDist * Math.cos(Math.PI / 3)),
    ];
    const pv = [
      bv[1],
      bv[2],
      bv[0],
      new THREE.Vector3(d * Math.sin(Math.PI / 3), 0, d * Math.cos(Math.PI / 3)),
      new THREE.Vector3(-d * Math.sin(Math.PI / 3), 0, d * Math.cos(Math.PI / 3)),
    ];
    return {
      bondVectors: bv,
      lonePairVectors: lp,
      polyhedronVectors: pv,
      polyhedronEdges: [
        [0, 2], [0, 3], [0, 4],
        [1, 2], [1, 3], [1, 4],
        [2, 3], [3, 4], [4, 2],
      ],
    };
  }

  if (vseprId === 'AX2E3') {
    const bv = [new THREE.Vector3(0, d, 0), new THREE.Vector3(0, -d, 0)];
    const lp = [0, 1, 2].map((i) => {
      const a = (i * 2 * Math.PI) / 3;
      return new THREE.Vector3(lpDist * Math.cos(a), 0, lpDist * Math.sin(a));
    });
    const pv = [
      bv[0],
      bv[1],
      ...[0, 1, 2].map((i) => {
        const a = (i * 2 * Math.PI) / 3;
        return new THREE.Vector3(d * Math.cos(a), 0, d * Math.sin(a));
      }),
    ];
    return {
      bondVectors: bv,
      lonePairVectors: lp,
      polyhedronVectors: pv,
      polyhedronEdges: [
        [0, 2], [0, 3], [0, 4],
        [1, 2], [1, 3], [1, 4],
        [2, 3], [3, 4], [4, 2],
      ],
    };
  }

  if (vseprId === 'AX6') {
    const bv = [
      new THREE.Vector3(d, 0, 0),
      new THREE.Vector3(-d, 0, 0),
      new THREE.Vector3(0, d, 0),
      new THREE.Vector3(0, -d, 0),
      new THREE.Vector3(0, 0, d),
      new THREE.Vector3(0, 0, -d),
    ];
    return {
      bondVectors: bv,
      lonePairVectors: [],
      polyhedronVectors: bv,
      polyhedronEdges: [
        [2, 0], [2, 1], [2, 4], [2, 5],
        [3, 0], [3, 1], [3, 4], [3, 5],
        [0, 4], [4, 1], [1, 5], [5, 0],
      ],
    };
  }

  if (vseprId === 'AX5E') {
    const angle = ((angleDegrees ?? 84.8) * Math.PI) / 180;
    const basY = d * Math.cos(angle);
    const basR = d * Math.sin(angle);
    const bv = [
      new THREE.Vector3(0, d, 0),
      new THREE.Vector3(basR, basY, 0),
      new THREE.Vector3(0, basY, basR),
      new THREE.Vector3(-basR, basY, 0),
      new THREE.Vector3(0, basY, -basR),
    ];
    const lp = [new THREE.Vector3(0, -lpDist, 0)];
    const pv = [bv[1], bv[3], bv[0], new THREE.Vector3(0, -d, 0), bv[2], bv[4]];
    return {
      bondVectors: bv,
      lonePairVectors: lp,
      polyhedronVectors: pv,
      polyhedronEdges: [
        [2, 0], [2, 1], [2, 4], [2, 5],
        [3, 0], [3, 1], [3, 4], [3, 5],
        [0, 4], [4, 1], [1, 5], [5, 0],
      ],
    };
  }

  // AX4E2
  const bv = [
    new THREE.Vector3(d, 0, 0),
    new THREE.Vector3(0, 0, d),
    new THREE.Vector3(-d, 0, 0),
    new THREE.Vector3(0, 0, -d),
  ];
  const lp = [new THREE.Vector3(0, lpDist, 0), new THREE.Vector3(0, -lpDist, 0)];
  const pv = [
    bv[0],
    bv[2],
    new THREE.Vector3(0, d, 0),
    new THREE.Vector3(0, -d, 0),
    bv[1],
    bv[3],
  ];
  return {
    bondVectors: bv,
    lonePairVectors: lp,
    polyhedronVectors: pv,
    polyhedronEdges: [
      [2, 0], [2, 1], [2, 4], [2, 5],
      [3, 0], [3, 1], [3, 4], [3, 5],
      [0, 4], [4, 1], [1, 5], [5, 0],
    ],
  };
}

function buildBondAndAtom(
  targetVec: THREE.Vector3,
  centralRadius: number,
  site: VseprBondSite
): THREE.Group {
  const group = new THREE.Group();
  const len = targetVec.length();
  _dirVec.copy(targetVec).normalize();
  _quat.setFromUnitVectors(UP_VEC, _dirVec);
  group.quaternion.copy(_quat);

  const bondMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.45,
    roughness: 0.32,
  });

  const startY = centralRadius * 0.72;
  const endY = len - site.atom.radius * 0.55;
  const bondLen = Math.max(0.35, endY - startY);
  const midY = startY + bondLen * 0.5;

  if (site.bondOrder === 1) {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, bondLen, 20), bondMat);
    rod.position.y = midY;
    rod.castShadow = true;
    group.add(rod);
  } else if (site.bondOrder === 2) {
    const offset = 0.085;
    for (const dx of [-offset, offset]) {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, bondLen, 16), bondMat);
      rod.position.set(dx, midY, 0);
      rod.castShadow = true;
      group.add(rod);
    }
  } else {
    const offset = 0.095;
    for (let i = 0; i < 3; i++) {
      const a = (i * 2 * Math.PI) / 3;
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, bondLen, 14), bondMat);
      rod.position.set(Math.cos(a) * offset, midY, Math.sin(a) * offset);
      rod.castShadow = true;
      group.add(rod);
    }
  }

  const atomMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(site.atom.colorHex),
    roughness: 0.28,
    metalness: 0.06,
    clearcoat: 0.35,
    clearcoatRoughness: 0.2,
  });
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(site.atom.radius, 32, 32), atomMat);
  sphere.position.y = len;
  sphere.castShadow = true;
  group.add(sphere);

  return group;
}

function buildLonePairLobe(targetVec: THREE.Vector3): THREE.Group {
  const group = new THREE.Group();
  const len = targetVec.length();
  _dirVec.copy(targetVec).normalize();
  _quat.setFromUnitVectors(UP_VEC, _dirVec);
  group.quaternion.copy(_quat);

  // Teardrop orbital lobe rendered as a crisp quad wireframe mesh
  const nLat = 14;
  const nLon = 20;
  const rx = 0.36;
  const ry = 0.58;
  const rz = 0.36;
  const cy = len * 0.72;
  const positions: number[] = [];

  const pt = (i: number, j: number): [number, number, number] => {
    const theta = (i / nLat) * Math.PI;
    const phi = (j / nLon) * Math.PI * 2;
    return [
      rx * Math.sin(theta) * Math.cos(phi),
      cy + ry * Math.cos(theta),
      rz * Math.sin(theta) * Math.sin(phi),
    ];
  };

  for (let i = 0; i < nLat; i++) {
    for (let j = 0; j < nLon; j++) {
      const p00 = pt(i, j);
      const p10 = pt(i + 1, j);
      positions.push(...p00, ...p10);
      if (i > 0) {
        const p01 = pt(i, j + 1);
        positions.push(...p00, ...p01);
      }
    }
  }

  const lobeGeo = new THREE.BufferGeometry();
  lobeGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const lobeMat = new THREE.LineBasicMaterial({
    color: 0xd97706,
    transparent: true,
    opacity: 0.72,
  });
  group.add(new THREE.LineSegments(lobeGeo, lobeMat));

  // Two paired nonbonding electrons inside the lobe
  const dotMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    emissive: 0xb45309,
    emissiveIntensity: 0.3,
    roughness: 0.25,
  });
  const dotGeo = new THREE.SphereGeometry(0.075, 16, 16);
  const dotA = new THREE.Mesh(dotGeo, dotMat);
  dotA.position.set(-0.12, len * 0.88, 0);
  const dotB = new THREE.Mesh(dotGeo, dotMat);
  dotB.position.set(0.12, len * 0.88, 0);
  group.add(dotA, dotB);

  return group;
}

function buildDipoleArrowMesh(
  origin: THREE.Vector3,
  dirUnit: THREE.Vector3,
  length: number,
  colorHex: number,
  withPlusTail: boolean
): THREE.Group {
  const group = new THREE.Group();
  group.position.copy(origin);
  _quat.setFromUnitVectors(UP_VEC, dirUnit);
  group.quaternion.copy(_quat);

  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.16,
    roughness: 0.3,
    metalness: 0.15,
  });

  const headLen = Math.min(0.32, length * 0.34);
  const shaftLen = Math.max(0.14, length - headLen);
  const shaftRad = withPlusTail ? 0.032 : 0.048;
  const headRad = withPlusTail ? 0.092 : 0.135;

  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(shaftRad, shaftRad, shaftLen, 14),
    mat
  );
  shaft.position.y = shaftLen * 0.5;
  group.add(shaft);

  const cone = new THREE.Mesh(
    new THREE.ConeGeometry(headRad, headLen, 16),
    mat
  );
  cone.position.y = shaftLen + headLen * 0.5;
  group.add(cone);

  if (withPlusTail) {
    // Classic chemistry dipole "+" cross bar near the delta+ tail
    const crossBar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.22, 10),
      mat
    );
    crossBar.rotation.z = Math.PI / 2;
    crossBar.position.y = 0.14;
    group.add(crossBar);
  }

  return group;
}

function buildDipoleVectorsGroup(
  vseprId: VseprClassId,
  centralAtom: AtomAppearance,
  outerBonds: VseprBondSite[],
  bondVectors: THREE.Vector3[],
  angleDegrees?: number
): THREE.Group {
  const group = new THREE.Group();
  const { netVector, netMagnitude, bondTerms } = computeNetDipoleVector(
    vseprId,
    centralAtom,
    outerBonds,
    angleDegrees
  );

  // Individual bond dipoles offset parallel to each bond rod so they stay visible
  bondTerms.forEach((term, idx) => {
    const bv = bondVectors[idx];
    if (!bv || Math.abs(term.deltaChi) < 0.05) return;

    const bondDir = bv.clone().normalize();
    // Pick a clean perpendicular offset direction
    const refUp = Math.abs(bondDir.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1);
    const perp = new THREE.Vector3().crossVectors(bondDir, refUp).normalize().multiplyScalar(0.28);

    const sign = term.deltaChi >= 0 ? 1 : -1;
    const arrowDir = bondDir.clone().multiplyScalar(sign);
    const arrowLen = Math.min(1.15, 0.42 + Math.abs(term.deltaChi) * 0.35);

    const midPoint = bv.clone().multiplyScalar(0.52).add(perp);
    const origin = midPoint.clone().addScaledVector(arrowDir, -arrowLen * 0.5);

    group.add(buildDipoleArrowMesh(origin, arrowDir, arrowLen, 0x0284c7, true));
  });

  // Resultant molecular net dipole arrow
  if (netMagnitude > 0.04) {
    const netDir = new THREE.Vector3(netVector[0], netVector[1], netVector[2]).normalize();
    const netLen = Math.min(2.35, 1.05 + netMagnitude * 0.48);
    const origin = netDir.clone().multiplyScalar(0.15);
    group.add(buildDipoleArrowMesh(origin, netDir, netLen, 0x059669, false));
  }

  return group;
}

function buildSymmetryOverlay(vseprId: VseprClassId, angleDegrees?: number): THREE.Group {
  const group = new THREE.Group();

  // Principal rotation axis direction (C_n)
  let axisDir = new THREE.Vector3(0, 1, 0);
  let mirrorNormal: THREE.Vector3 | null = new THREE.Vector3(0, 0, 1);

  if (vseprId === 'AX2' && (angleDegrees === undefined || angleDegrees >= 179.9)) {
    axisDir = new THREE.Vector3(1, 0, 0);
    mirrorNormal = new THREE.Vector3(1, 0, 0); // sigma_h perpendicular to molecular axis
  } else if (vseprId === 'AX3' && (angleDegrees === undefined || angleDegrees >= 119.9)) {
    axisDir = new THREE.Vector3(0, 0, 1); // C3 perpendicular to xy plane
    mirrorNormal = new THREE.Vector3(0, 0, 1); // sigma_h molecular plane
  } else if (vseprId === 'AX4') {
    axisDir = new THREE.Vector3(1, 1, 1).normalize(); // one of the four C3 axes
    mirrorNormal = new THREE.Vector3(0, 1, -1).normalize(); // sigma_d plane
  } else if (vseprId === 'AX4E' || vseprId === 'AX3E2') {
    axisDir = new THREE.Vector3(0, 0, 1); // C2 bisector axis along z
    mirrorNormal = new THREE.Vector3(1, 0, 0); // sigma_v plane containing axial atoms
  } else if (vseprId === 'AX5') {
    axisDir = new THREE.Vector3(0, 1, 0); // C3 axial axis along y
    mirrorNormal = new THREE.Vector3(0, 1, 0); // sigma_h equatorial plane
  } else if (vseprId === 'AX6' || vseprId === 'AX4E2' || vseprId === 'AX5E') {
    axisDir = new THREE.Vector3(0, 1, 0); // C4 axis along y
    mirrorNormal = vseprId === 'AX5E' ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
  }

  // Dashed principal rotation axis rod
  const axisRadius = 2.45;
  const dashCount = 15;
  const dashPositions: number[] = [];
  for (let i = 0; i < dashCount; i++) {
    const t0 = -axisRadius + (i / dashCount) * (2 * axisRadius);
    const t1 = t0 + (2 * axisRadius) / (dashCount * 1.85);
    dashPositions.push(
      axisDir.x * t0, axisDir.y * t0, axisDir.z * t0,
      axisDir.x * t1, axisDir.y * t1, axisDir.z * t1
    );
  }
  const axisGeo = new THREE.BufferGeometry();
  axisGeo.setAttribute('position', new THREE.Float32BufferAttribute(dashPositions, 3));
  const axisMat = new THREE.LineBasicMaterial({
    color: 0x7c3aed,
    transparent: true,
    opacity: 0.85,
  });
  group.add(new THREE.LineSegments(axisGeo, axisMat));

  // Small end beads on principal rotation axis
  const capGeo = new THREE.SphereGeometry(0.06, 12, 12);
  const capMat = new THREE.MeshBasicMaterial({ color: 0x7c3aed });
  const capA = new THREE.Mesh(capGeo, capMat);
  capA.position.copy(axisDir).multiplyScalar(axisRadius);
  const capB = new THREE.Mesh(capGeo, capMat);
  capB.position.copy(axisDir).multiplyScalar(-axisRadius);
  group.add(capA, capB);

  // Principal mirror plane sigma (subtle translucent circle + wireframe ring)
  if (mirrorNormal) {
    const planeGroup = new THREE.Group();
    const planeQuat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      mirrorNormal.clone().normalize()
    );
    planeGroup.quaternion.copy(planeQuat);

    const discGeo = new THREE.CircleGeometry(2.15, 48);
    const discMat = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    planeGroup.add(new THREE.Mesh(discGeo, discMat));

    const ringPositions: number[] = [];
    const segs = 64;
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      ringPositions.push(
        2.15 * Math.cos(a0), 2.15 * Math.sin(a0), 0,
        2.15 * Math.cos(a1), 2.15 * Math.sin(a1), 0
      );
    }
    const ringGeo = new THREE.BufferGeometry();
    ringGeo.setAttribute('position', new THREE.Float32BufferAttribute(ringPositions, 3));
    const ringMat = new THREE.LineBasicMaterial({
      color: 0x7c3aed,
      transparent: true,
      opacity: 0.48,
    });
    planeGroup.add(new THREE.LineSegments(ringGeo, ringMat));
    group.add(planeGroup);
  }

  return group;
}

function buildElectronDomainFrame(
  vectors: THREE.Vector3[],
  edges: Array<[number, number]>
): THREE.LineSegments {
  const positions: number[] = [];
  for (const [i, j] of edges) {
    const a = vectors[i];
    const b = vectors[j];
    if (!a || !b) continue;
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const mat = new THREE.LineBasicMaterial({
    color: 0x2563eb,
    transparent: true,
    opacity: 0.42,
  });
  return new THREE.LineSegments(geo, mat);
}

export function VseprViewer3D({
  vseprId,
  centralAtom,
  outerBonds,
  angleDegrees,
  formulaTex,
  formulaAriaLabel,
}: VseprViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [showLonePairs, setShowLonePairs] = useState(true);
  const [showDomainCage, setShowDomainCage] = useState(true);
  const [showDipoles, setShowDipoles] = useState(false);
  const [showSymmetry, setShowSymmetry] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const sceneControlRef = useRef<{
    rebuildMolecule: () => void;
    resetCamera: () => void;
    setAutoRotate: (v: boolean) => void;
  } | null>(null);

  const propsRef = useRef({
    vseprId,
    centralAtom,
    outerBonds,
    angleDegrees,
    showLonePairs,
    showDomainCage,
    showDipoles,
    showSymmetry,
    autoRotate,
  });
  propsRef.current = {
    vseprId,
    centralAtom,
    outerBonds,
    angleDegrees,
    showLonePairs,
    showDomainCage,
    showDipoles,
    showSymmetry,
    autoRotate,
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx = createThreeSceneContext(container, {
      background: 0xf8fafc,
      fogNear: 13,
      fogFar: 28,
      toneMappingExposure: 1.06,
      fov: 38,
      far: 100,
      minWidth: 300,
      minHeight: 320,
      dampingFactor: 0.07,
      minDistance: 3.0,
      maxDistance: 12,
      enablePan: false,
      autoRotateSpeed: 1.4,
    });
    if (!ctx) {
      setWebglUnavailable(true);
      return;
    }

    const { renderer, scene, camera, controls, isSoftwareGl, prefersReduced } = ctx;
    const prefersReducedMotion = prefersReduced;

    const defaultCamPos = new THREE.Vector3(3.8, 2.5, 5.2);
    camera.position.copy(defaultCamPos);
    controls.target.set(0, 0, 0);

    const hemi = new THREE.HemisphereLight(0xf1f5f9, 0x94a3b8, 0.88);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.85);
    keyLight.position.set(5, 7, 4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.9);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    const shadowTex = createContactShadowTexture({
      rgb: '15, 23, 42',
      innerRadius: 12,
      outerRadius: 124,
      innerAlpha: 0.2,
      midAlpha: 0.07,
    });
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 6.4),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.72,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.35;
    scene.add(shadowPlane);

    const moleculeGroup = new THREE.Group();
    scene.add(moleculeGroup);

    const rebuildMolecule = () => {
      while (moleculeGroup.children.length > 0) {
        const child = moleculeGroup.children[0];
        moleculeGroup.remove(child);
        disposeObjectTree(child);
      }

      const {
        vseprId: vId,
        centralAtom: cAtom,
        outerBonds: oBonds,
        angleDegrees: angleDeg,
        showLonePairs: showLp,
        showDomainCage: showCage,
        showDipoles: showDip,
        showSymmetry: showSym,
      } = propsRef.current;

      const centralMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(cAtom.colorHex),
        roughness: 0.26,
        metalness: 0.08,
        clearcoat: 0.4,
        clearcoatRoughness: 0.18,
      });
      const centralSphere = new THREE.Mesh(
        new THREE.SphereGeometry(cAtom.radius, 36, 36),
        centralMat
      );
      centralSphere.castShadow = true;
      moleculeGroup.add(centralSphere);

      const layout = getDomainLayout(vId, angleDeg);
      const fallbackSite: VseprBondSite = { atom: ATOMS.F, bondOrder: 1 };

      layout.bondVectors.forEach((vec, idx) => {
        const site = oBonds[idx] ?? fallbackSite;
        moleculeGroup.add(buildBondAndAtom(vec, cAtom.radius, site));
      });

      if (showLp) {
        layout.lonePairVectors.forEach((lpVec) => {
          moleculeGroup.add(buildLonePairLobe(lpVec));
        });
      }

      if (showCage && layout.polyhedronEdges.length > 0) {
        moleculeGroup.add(
          buildElectronDomainFrame(layout.polyhedronVectors, layout.polyhedronEdges)
        );
      }

      if (showDip) {
        moleculeGroup.add(
          buildDipoleVectorsGroup(vId, cAtom, oBonds, layout.bondVectors, angleDeg)
        );
      }

      if (showSym) {
        moleculeGroup.add(buildSymmetryOverlay(vId, angleDeg));
      }

      moleculeGroup.rotation.set(0.08, 0.25, 0);
    };

    rebuildMolecule();
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let transitionActive = false;
    let camTargetPos = defaultCamPos.clone();
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
        gl.flush();
        if (!sync) {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const poll = () => {
          const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } catch {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function requestRender() {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        renderDirty = false;
        const now = performance.now();
        const delta = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (transitionActive) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, camTargetPos.x, 7, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, camTargetPos.y, 7, delta);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, camTargetPos.z, 7, delta);
          if (camera.position.distanceTo(camTargetPos) < 0.03) {
            camera.position.copy(camTargetPos);
            transitionActive = false;
          }
        }

        const needsAnotherFrame =
          controls.update() ||
          transitionActive ||
          (propsRef.current.autoRotate && !isSoftwareGl && !prefersReducedMotion);

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsAnotherFrame) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    sceneControlRef.current = {
      rebuildMolecule: () => {
        rebuildMolecule();
        requestRender();
      },
      resetCamera: () => {
        camTargetPos = defaultCamPos.clone();
        transitionActive = true;
        controls.target.set(0, 0, 0);
        requestRender();
      },
      setAutoRotate: (v: boolean) => {
        controls.autoRotate = v && !isSoftwareGl && !prefersReducedMotion;
        if (controls.autoRotate) requestRender();
      },
    };

    const handleControlStart = () => {
      transitionActive = false;
    };
    const handleControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('change', handleControlChange);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };
    const handleContextRestored = () => {
      rebuildMolecule();
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    requestRender();

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('change', handleControlChange);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      shadowTex.dispose();
      ctx.dispose();
      sceneControlRef.current = null;
    };
  }, []);

  useEffect(() => {
    sceneControlRef.current?.rebuildMolecule();
  }, [
    vseprId,
    centralAtom,
    outerBonds,
    angleDegrees,
    showLonePairs,
    showDomainCage,
    showDipoles,
    showSymmetry,
  ]);

  useEffect(() => {
    sceneControlRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  const spec = VSEPR_SPECS[vseprId];

  return (
    <div className="relative flex flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
      {/* Top-Left Minimal Spec Header */}
      <div className="pointer-events-none absolute left-4 top-4 z-10 max-w-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 px-3.5 py-2.5 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <KatexInline tex={formulaTex} className="font-semibold text-slate-800 dark:text-slate-200" />
          <span aria-hidden="true">·</span>
          <KatexInline tex={spec.pointGroupTex} className="text-slate-600 dark:text-slate-400" />
          <span aria-hidden="true">·</span>
          <KatexInline tex={spec.hybridizationTex} className="text-slate-700 dark:text-slate-300" />
        </div>
        <h3 className="mt-0.5 font-serif text-lg font-semibold text-slate-900 dark:text-slate-100">
          {spec.molecularGeometry}
        </h3>
        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
          Electron geometry:{' '}
          <span className="font-medium text-slate-800 dark:text-slate-200">{spec.electronGeometry}</span>
        </p>
        {(showDipoles || showSymmetry) && (
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-100 dark:border-slate-800 pt-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">
            {showDipoles && (
              <>
                <span className="text-sky-700 dark:text-sky-400">Bond dipole</span>
                <span className="text-emerald-700 dark:text-emerald-400">Net dipole</span>
              </>
            )}
            {showSymmetry && (
              <span className="text-violet-700 dark:text-violet-400">
                Principal axis &amp; <KatexInline tex="\sigma" /> plane
              </span>
            )}
          </div>
        )}
      </div>

      {/* Isolated 3D WebGL Viewport */}
      <div
        ref={mountRef}
        className="relative h-[430px] w-full cursor-grab active:cursor-grabbing sm:h-[490px]"
        aria-label={`Interactive 3D VSEPR molecular geometry viewer for ${formulaAriaLabel}`}
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-600 dark:text-slate-400">
              {formulaAriaLabel} ({spec.notation}): {spec.molecularGeometry}
            </p>
          </div>
        )}
      </div>

      {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion, No backdrop-filter) */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 flex w-[95%] max-w-2xl -translate-x-1/2 flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-200 shadow-xs hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              Show Controls
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              Hide Controls
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="pointer-events-auto flex w-full flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 p-2 shadow-sm">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowLonePairs((v) => !v)}
                aria-pressed={showLonePairs}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showLonePairs
                    ? 'border-amber-600 dark:border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                Lone Pairs ({spec.lonePairs})
              </button>
              <button
                type="button"
                onClick={() => setShowDomainCage((v) => !v)}
                aria-pressed={showDomainCage}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showDomainCage
                    ? 'border-blue-700 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                Frame
              </button>
              <button
                type="button"
                onClick={() => setShowDipoles((v) => !v)}
                aria-pressed={showDipoles}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showDipoles
                    ? 'border-emerald-700 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                Dipoles
              </button>
              <button
                type="button"
                onClick={() => setShowSymmetry((v) => !v)}
                aria-pressed={showSymmetry}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showSymmetry
                    ? 'border-violet-700 dark:border-violet-500 bg-violet-50 dark:bg-violet-950/60 text-violet-900 dark:text-violet-300'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                Symmetry
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                aria-pressed={autoRotate}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  autoRotate
                    ? 'border-slate-900 dark:border-blue-600 bg-slate-900 dark:bg-blue-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                Orbit
              </button>
              <button
                type="button"
                onClick={() => sceneControlRef.current?.resetCamera()}
                aria-label="Reset camera view"
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
