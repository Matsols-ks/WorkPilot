// Phase 4.1+ — Interactive 3D Isometric Clay Virtual Office (Three.js)
// Renders an open-front, glass-walled workplace with five animated people.
import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export const AGENT_KEYS = [
  "scenario_director",
  "manager_agent",
  "teammate_agent",
  "client_agent",
  "evaluator_agent",
] as const;
export type AgentKey = (typeof AGENT_KEYS)[number];

export type AgentState =
  | "not in use"
  | "thinking"
  | "generating"
  | "waiting for the candidate"
  | "completed"
  | "failed";

export interface AgentMetaInfo {
  label: string;
  short: string;
  room: string;
  role: string;
  color: string;
  hair: string;
  icon: string;
}

export const AGENT_META: Record<AgentKey, AgentMetaInfo> = {
  scenario_director: {
    label: "Scenario Director",
    short: "Director",
    room: "Simulation Lounge",
    role: "Designs the scenario & conversation plan",
    color: "#EC4899",
    hair: "#F472B6",
    icon: "SD",
  },
  manager_agent: {
    label: "Manager Agent",
    short: "Manager",
    room: "Manager Office",
    role: "Assigns tasks, challenges decisions",
    color: "#F59E0B",
    hair: "#D97706",
    icon: "MA",
  },
  teammate_agent: {
    label: "Teammate Agent",
    short: "Teammate",
    room: "Team Workspace",
    role: "Raises dependencies, negotiates deadlines",
    color: "#3B82F6",
    hair: "#2563EB",
    icon: "TA",
  },
  client_agent: {
    label: "Client Agent",
    short: "Client",
    room: "Client Room",
    role: "Demands commitments, escalates concerns",
    color: "#FB7185",
    hair: "#E11D48",
    icon: "CA",
  },
  evaluator_agent: {
    label: "Evaluator Agent",
    short: "Evaluator",
    room: "Evaluator Room",
    role: "Independent scoring of your work",
    color: "#10B981",
    hair: "#059669",
    icon: "EA",
  },
};

export const STATE_COLOR: Record<AgentState, string> = {
  "not in use": "#94A3B8",
  "thinking": "#64748B",
  "generating": "#6366F1",
  "waiting for the candidate": "#F59E0B",
  "completed": "#10B981",
  "failed": "#EF4444",
};

interface StationCoord {
  x: number;
  y: number;
  z: number;
  rotY: number;
  seated: boolean;
  glasses?: boolean;
}

const STATIONS: Record<AgentKey, StationCoord> = {
  scenario_director: { x: -2.4, y: 0.25, z: -2.3, rotY: Math.PI, seated: false },
  manager_agent: { x: -0.3, y: 0.25, z: -1.1, rotY: Math.PI + 0.2, seated: true, glasses: true },
  teammate_agent: { x: 1.7, y: 0.25, z: 0.25, rotY: Math.PI - 0.35, seated: true },
  client_agent: { x: 3.45, y: 0.25, z: 1.55, rotY: -0.8, seated: true },
  evaluator_agent: { x: -2.6, y: 0.25, z: 1.75, rotY: Math.PI + 0.7, seated: true, glasses: true },
};

function makeChartTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 280;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, 512, 280);
    ctx.fillStyle = "#F1F5F9";
    ctx.fillRect(16, 16, 480, 248);
    ctx.fillStyle = "#1E293B";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("LIVE WORKPLACE SIMULATION", 34, 52);
    const bars = [
      { h: 110, col: "#6366F1" },
      { h: 150, col: "#3B82F6" },
      { h: 85, col: "#F59E0B" },
      { h: 135, col: "#10B981" },
      { h: 165, col: "#EC4899" },
    ];
    bars.forEach((b, i) => {
      ctx.fillStyle = b.col;
      ctx.fillRect(46 + i * 54, 224 - b.h, 34, b.h);
    });
    // Donut gauge on right
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.arc(405, 148, 52, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#6366F1";
    ctx.beginPath();
    ctx.arc(405, 148, 52, -Math.PI / 2, Math.PI * 0.9);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function makeGridTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#F6F8FC";
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = "#E6ECF5";
    ctx.lineWidth = 2;
    for (let i = 0; i <= 512; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function clayMat(hex: string | number, roughness = 0.55): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color: hex, roughness, metalness: 0.05 });
}

function personCapsule(radius: number, length: number, material: THREE.Material): THREE.Mesh {
  return new THREE.Mesh(new THREE.CapsuleGeometry(radius, length, 5, 12), material);
}

function buildDesk(w: number, d: number, x: number, z: number, rotY = 0): THREE.Group {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.1, d), clayMat("#FFFFFF", 0.4));
  top.position.y = 0.85;
  top.castShadow = true;
  top.receiveShadow = true;
  g.add(top);

  const legMat = clayMat("#CBD5E1", 0.5);
  const lx = w / 2 - 0.12;
  const lz = d / 2 - 0.12;
  for (const [px, pz] of [[-lx, -lz], [lx, -lz], [-lx, lz], [lx, lz]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.82, 12), legMat);
    leg.position.set(px, 0.41, pz);
    leg.castShadow = true;
    g.add(leg);
  }
  g.position.set(x, 0.25, z);
  g.rotation.y = rotY;
  return g;
}

function buildMonitor(x: number, y: number, z: number, rotY = 0, accent = "#6366F1"): THREE.Group {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.56, 0.05), clayMat("#E2E8F0", 0.35));
  frame.position.y = 0.38;
  frame.castShadow = true;
  g.add(frame);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.86, 0.47),
    new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 0.25, roughness: 0.25 }),
  );
  screen.position.set(0, 0.38, 0.028);
  g.add(screen);
  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.08), clayMat("#CBD5E1", 0.4));
  stand.position.set(0, 0.09, -0.02);
  g.add(stand);
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.2), clayMat("#CBD5E1", 0.4));
  base.position.set(0, 0.015, 0);
  g.add(base);
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  return g;
}

function buildPlant(x: number, z: number, scale = 1): THREE.Group {
  const g = new THREE.Group();
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.38, 16), clayMat("#FFFFFF", 0.45));
  pot.position.y = 0.19;
  pot.castShadow = true;
  g.add(pot);
  const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.04, 16), clayMat("#78350F", 0.9));
  soil.position.y = 0.37;
  g.add(soil);
  const leafMat = clayMat("#22C55E", 0.55);
  const leafMat2 = clayMat("#16A34A", 0.55);
  const blobs: [number, number, number, number, boolean][] = [
    [0, 0.62, 0, 0.26, false],
    [-0.16, 0.54, 0.1, 0.18, true],
    [0.18, 0.56, -0.08, 0.19, false],
    [0.04, 0.78, 0.06, 0.17, true],
  ];
  for (const [bx, by, bz, r, alt] of blobs) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 16), alt ? leafMat2 : leafMat);
    leaf.position.set(bx, by, bz);
    leaf.castShadow = true;
    g.add(leaf);
  }
  g.position.set(x, 0.25, z);
  g.scale.setScalar(scale);
  return g;
}

function buildChair(x: number, z: number, rotY = 0): THREE.Group {
  const g = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.1, 0.5), clayMat("#E2E8F0", 0.6));
  seat.position.y = 0.5;
  seat.castShadow = true;
  g.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.52, 0.1), clayMat("#CBD5E1", 0.6));
  back.position.set(0, 0.78, -0.22);
  back.castShadow = true;
  g.add(back);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.45, 10), clayMat("#94A3B8", 0.4));
  stem.position.y = 0.24;
  g.add(stem);
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.05, 16), clayMat("#94A3B8", 0.4));
  foot.position.y = 0.025;
  g.add(foot);
  g.position.set(x, 0.25, z);
  g.rotation.y = rotY;
  return g;
}

interface CharRig {
  root: THREE.Group;
  body: THREE.Group;
  ring: THREE.Mesh;
  ringMat: THREE.MeshStandardMaterial;
  leftArm: THREE.Mesh;
  rightArm: THREE.Mesh;
  baseY: number;
}

function buildCharacter(k: AgentKey, coord: StationCoord): CharRig {
  const meta = AGENT_META[k];
  const root = new THREE.Group();
  root.userData = { agentKey: k };

  const ringMat = new THREE.MeshStandardMaterial({
    color: "#94A3B8",
    emissive: "#94A3B8",
    emissiveIntensity: 0.35,
    roughness: 0.35,
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.04, 12, 32), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.03;
  root.add(ring);

  const body = new THREE.Group();
  const baseY = coord.seated ? 0.46 : 0.0;
  body.position.y = baseY;

  const skinTone: Record<AgentKey, string> = {
    scenario_director: "#C98762", manager_agent: "#8F5D48", teammate_agent: "#E2B394",
    client_agent: "#A86F54", evaluator_agent: "#D49A76",
  };
  const skin = clayMat(skinTone[k], 0.62);
  const shirt = clayMat(meta.color, 0.52);
  const hair = clayMat(meta.hair, 0.55);

  // Legs (standing or seated)
  const legMat = clayMat(k === "client_agent" ? "#253347" : "#303a4a", 0.72);
  if (!coord.seated) {
    for (const lx of [-0.11, 0.11]) {
      const leg = personCapsule(0.075, 0.28, legMat);
      leg.position.set(lx, 0.24, 0);
      leg.castShadow = true;
      body.add(leg);
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.24), clayMat("#222b39", 0.8));
      shoe.position.set(lx, 0.045, 0.055);
      shoe.castShadow = true;
      body.add(shoe);
    }
  } else {
    for (const lx of [-0.12, 0.12]) {
      const thigh = personCapsule(0.075, 0.2, legMat);
      thigh.rotation.x = Math.PI / 2;
      thigh.position.set(lx, 0.02, 0.18);
      thigh.castShadow = true;
      body.add(thigh);
      const shin = personCapsule(0.065, 0.17, legMat);
      shin.position.set(lx, -0.2, 0.35);
      shin.castShadow = true;
      body.add(shin);
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.08, 0.22), clayMat("#222b39", 0.8));
      shoe.position.set(lx, -0.33, 0.4);
      shoe.castShadow = true;
      body.add(shoe);
    }
  }

  // Torso (rounded clay capsule look)
  const torsoY = coord.seated ? 0.32 : 0.68;
  const torso = personCapsule(0.22, 0.18, shirt);
  torso.position.y = torsoY;
  torso.castShadow = true;
  body.add(torso);

  // Head
  const headY = torsoY + 0.48;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 24, 24), skin);
  head.position.y = headY;
  head.castShadow = true;
  body.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.13, 14), skin);
  neck.position.y = torsoY + 0.31;
  neck.castShadow = true;
  body.add(neck);

  // Hair cap + bun/tuft
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.265, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.55),
    hair,
  );
  hairCap.position.set(0, headY + 0.03, -0.02);
  hairCap.rotation.x = -0.25;
  hairCap.castShadow = true;
  body.add(hairCap);

  if (k === "manager_agent" || k === "evaluator_agent") {
    const sidePart = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), hair);
    sidePart.scale.set(1.2, 0.58, 1.0);
    sidePart.position.set(0.12, headY + 0.08, -0.04);
    sidePart.castShadow = true;
    body.add(sidePart);
  } else {
    const tuft = new THREE.Mesh(new THREE.SphereGeometry(k === "client_agent" ? 0.16 : 0.11, 14, 14), hair);
    tuft.position.set(k === "client_agent" ? -0.08 : 0, headY + 0.25, -0.08);
    tuft.castShadow = true;
    body.add(tuft);
  }

  // Eyes
  const eyeMat = clayMat("#0F172A", 0.2);
  for (const ex of [-0.085, 0.085]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), eyeMat);
    eye.position.set(ex, headY + 0.01, 0.23);
    body.add(eye);
  }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 10), skin);
  nose.position.set(0, headY - 0.035, 0.245);
  body.add(nose);
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.012, 0.012), clayMat("#75483B", 0.8));
  mouth.position.set(0, headY - 0.12, 0.236);
  body.add(mouth);

  // Optional glasses
  if (coord.glasses) {
    const frameMat = clayMat("#1E293B", 0.3);
    for (const ex of [-0.085, 0.085]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.01, 8, 16), frameMat);
      rim.position.set(ex, headY + 0.01, 0.245);
      body.add(rim);
    }
  }

  // Arms
  const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.36, 12), shirt);
  leftArm.position.set(-0.27, torsoY + 0.04, 0.12);
  leftArm.rotation.set(-0.7, 0, 0.2);
  leftArm.castShadow = true;
  body.add(leftArm);

  const rightArm = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.36, 12), shirt);
  rightArm.position.set(0.27, torsoY + 0.04, 0.12);
  rightArm.rotation.set(-0.7, 0, -0.2);
  rightArm.castShadow = true;
  body.add(rightArm);
  for (const [x, z] of [[-0.34, 0.25], [0.34, 0.25]]) {
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), skin);
    hand.position.set(x, torsoY - 0.08, z);
    hand.castShadow = true;
    body.add(hand);
  }

  // Propagate userData for easy raycast matching
  body.traverse(obj => {
    obj.userData.agentKey = k;
  });

  root.add(body);
  root.position.set(coord.x, coord.y, coord.z);
  root.rotation.y = coord.rotY;
  return { root, body, ring, ringMat, leftArm, rightArm, baseY };
}

export function Office3DScene({
  selected,
  onSelect,
  states,
  activeSpeakerKey,
  displayOnly = false,
}: {
  selected: AgentKey | null;
  onSelect: (k: AgentKey) => void;
  states: Record<AgentKey, { state: AgentState; note: string }>;
  activeSpeakerKey: AgentKey | null;
  displayOnly?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const statesRef = useRef(states);
  const selectedRef = useRef(selected);
  const activeSpeakerRef = useRef(activeSpeakerKey);
  const onSelectRef = useRef(onSelect);
  statesRef.current = states;
  selectedRef.current = selected;
  activeSpeakerRef.current = activeSpeakerKey;
  onSelectRef.current = onSelect;

  const [webglOk, setWebglOk] = useState(true);
  const [hovered, setHovered] = useState<AgentKey | null>(null);
  const [orbitOffset, setOrbitOffset] = useState(0);
  const orbitTargetRef = useRef(0);
  orbitTargetRef.current = orbitOffset;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglOk(false);
      return;
    }
    if (!renderer.getContext()) {
      setWebglOk(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();

    // Lighting — soft clay studio feel
    scene.background = new THREE.Color("#e9eef4");
    const hemi = new THREE.HemisphereLight(0xffffff, 0xc4cedb, 1.35);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffbeb, 1.3);
    sun.position.set(10, 16, 11);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 40;
    const d = 9;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    scene.add(sun);

    const rim = new THREE.DirectionalLight(0xe0e7ff, 0.5);
    rim.position.set(-10, 9, -8);
    scene.add(rim);

    // Isometric orthographic camera
    const camera = new THREE.OrthographicCamera(-6, 6, 4, -4, -30, 60);
    const baseCamDist = 16;
    const updateCamera = (w: number, h: number, yaw: number) => {
      const aspect = Math.max(w / Math.max(h, 1), 0.5);
      // Frame the full glass room, including its roofline and floor corners.
      const viewSize = Math.max(6.3, 9.2 / aspect);
      camera.left = -viewSize * aspect;
      camera.right = viewSize * aspect;
      camera.top = viewSize;
      camera.bottom = -viewSize;
      camera.updateProjectionMatrix();
      const angle = Math.PI / 4 + yaw;
      camera.position.set(Math.cos(angle) * baseCamDist, 12.0, Math.sin(angle) * baseCamDist);
      camera.lookAt(0, 1.15, 0);
    };

    // World group
    const world = new THREE.Group();
    scene.add(world);

    // 1. Floor and open-front glass room shell
    const floorTex = makeGridTexture();
    const floorTop = new THREE.Mesh(
      new THREE.BoxGeometry(10.6, 0.28, 8.6),
      [
        clayMat("#E2E8F0", 0.6),
        clayMat("#E2E8F0", 0.6),
        new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.78, metalness: 0.02 }),
        clayMat("#CBD5E1", 0.7),
        clayMat("#E2E8F0", 0.6),
        clayMat("#E2E8F0", 0.6),
      ],
    );
    floorTop.position.y = 0.11;
    floorTop.receiveShadow = true;
    floorTop.castShadow = true;
    world.add(floorTop);

    const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(10.85, 0.12, 8.85), clayMat("#b7c1ce", 0.72));
    basePlinth.position.y = -0.01;
    basePlinth.receiveShadow = true;
    world.add(basePlinth);

    const frameMat = clayMat("#536173", 0.42);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: "#c5e0ed", roughness: 0.18, metalness: 0.08, transparent: true,
      opacity: 0.24, transmission: 0.24, side: THREE.DoubleSide, depthWrite: false,
    });
    const rearLowWall = new THREE.Mesh(new THREE.BoxGeometry(10.55, 1.05, 0.16), clayMat("#e5e8ee", 0.72));
    rearLowWall.position.set(0, 0.77, -4.25);
    rearLowWall.castShadow = true;
    rearLowWall.receiveShadow = true;
    world.add(rearLowWall);
    const rearGlass = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 2.62), glassMat);
    rearGlass.position.set(0, 2.6, -4.16);
    world.add(rearGlass);

    // Glass returns and mullions make this a room while leaving the front open for a clear view.
    for (const side of [-1, 1]) {
      const lower = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.92, 8.45), clayMat("#e7eaf0", 0.72));
      lower.position.set(side * 5.22, 0.72, 0);
      lower.castShadow = true;
      lower.receiveShadow = true;
      world.add(lower);
      const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.045, 2.75, 8.42), glassMat);
      sideGlass.position.set(side * 5.22, 2.55, 0);
      world.add(sideGlass);
      for (const z of [-4.12, -1.35, 1.4, 4.12]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.105, 3.95, 0.105), frameMat);
        post.position.set(side * 5.22, 2.14, z);
        post.castShadow = true;
        world.add(post);
      }
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.1, 8.5), frameMat);
      topRail.position.set(side * 5.22, 4.12, 0);
      world.add(topRail);
    }
    for (const x of [-5.18, 0.45, 5.18]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 3.95, 0.11), frameMat);
      post.position.set(x, 2.14, -4.18);
      post.castShadow = true;
      world.add(post);
    }
    const rearRail = new THREE.Mesh(new THREE.BoxGeometry(10.55, 0.1, 0.13), frameMat);
    rearRail.position.set(0, 4.12, -4.18);
    world.add(rearRail);

    // 2. Scenario Director presentation wall & big live chart display
    const wall = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.35, 0.18), clayMat("#FFFFFF", 0.5));
    wall.position.set(-2.3, 1.62, -4.02);
    wall.castShadow = true;
    wall.receiveShadow = true;
    world.add(wall);

    const tvFrame = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.5, 0.1), clayMat("#1E293B", 0.35));
    tvFrame.position.set(-2.3, 1.62, -3.91);
    world.add(tvFrame);

    const tvScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.55, 1.32),
      new THREE.MeshBasicMaterial({ map: makeChartTexture() }),
    );
    tvScreen.position.set(-2.3, 1.62, -3.85);
    world.add(tvScreen);

    // 3. Central workstation desks (Manager + Teammate)
    world.add(buildDesk(2.5, 1.25, -0.3, -1.9, 0.1));
    world.add(buildMonitor(-0.4, 1.15, -1.95, 0.08, "#6366F1"));
    world.add(buildChair(-0.3, -1.1, Math.PI));

    world.add(buildDesk(2.5, 1.25, 1.9, -0.5, -0.35));
    world.add(buildMonitor(1.95, 1.15, -0.58, -0.35, "#3B82F6"));
    world.add(buildChair(1.7, 0.25, Math.PI - 0.35));

    // 4. Client Lounge sofa & side table (right front)
    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.42, 0.95), clayMat("#E2E8F0", 0.72));
    sofaBase.position.set(3.4, 0.46, 1.65);
    sofaBase.rotation.y = -0.8;
    sofaBase.castShadow = true;
    sofaBase.receiveShadow = true;
    world.add(sofaBase);

    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.65, 0.24), clayMat("#CBD5E1", 0.72));
    sofaBack.position.set(3.68, 0.75, 1.92);
    sofaBack.rotation.y = -0.8;
    sofaBack.castShadow = true;
    world.add(sofaBack);

    const coffeeTable = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 24), clayMat("#FFFFFF", 0.45));
    coffeeTable.position.set(2.2, 0.42, 2.35);
    coffeeTable.castShadow = true;
    world.add(coffeeTable);

    // 5. Evaluator round meeting table (front-left)
    const evalTable = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.1, 32), clayMat("#FFFFFF", 0.42));
    evalTable.position.set(-2.55, 0.96, 0.7);
    evalTable.castShadow = true;
    evalTable.receiveShadow = true;
    world.add(evalTable);
    const evalStem = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, 0.72, 16), clayMat("#CBD5E1", 0.5));
    evalStem.position.set(-2.55, 0.6, 0.7);
    world.add(evalStem);
    const webcamPod = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), clayMat("#1E293B", 0.3));
    webcamPod.position.set(-2.55, 1.09, 0.7);
    world.add(webcamPod);
    world.add(buildChair(-2.6, 1.75, Math.PI));

    // 6. Potted clay plants
    world.add(buildPlant(-4.35, -3.15, 1.15));
    world.add(buildPlant(4.2, -2.9, 1.0));
    world.add(buildPlant(-4.2, 3.25, 0.95));
    world.add(buildPlant(0.4, 3.3, 0.9));

    // 7. Build all 5 stylized clay characters
    const rigs: Record<AgentKey, CharRig> = {
      scenario_director: buildCharacter("scenario_director", STATIONS.scenario_director),
      manager_agent: buildCharacter("manager_agent", STATIONS.manager_agent),
      teammate_agent: buildCharacter("teammate_agent", STATIONS.teammate_agent),
      client_agent: buildCharacter("client_agent", STATIONS.client_agent),
      evaluator_agent: buildCharacter("evaluator_agent", STATIONS.evaluator_agent),
    };
    for (const k of AGENT_KEYS) {
      world.add(rigs[k].root);
    }

    // Sizing & camera
    let width = wrap.clientWidth || 720;
    let height = wrap.clientHeight || 400;
    renderer.setSize(width, height, false);
    updateCamera(width, height, orbitTargetRef.current);

    const ro = new ResizeObserver(() => {
      if (!wrap) return;
      width = wrap.clientWidth || 720;
      height = wrap.clientHeight || 400;
      renderer.setSize(width, height, false);
      updateCamera(width, height, currentYaw);
    });
    ro.observe(wrap);

    // Interaction: drag to gently tilt + click raycasting
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dragStartX: number | null = null;
    let dragBaseYaw = 0;
    let moved = false;
    let currentYaw = 0;

    const pickAgent = (clientX: number, clientY: number): AgentKey | null => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const targets = AGENT_KEYS.map(k => rigs[k].root);
      const hits = raycaster.intersectObjects(targets, true);
      if (hits.length > 0) {
        const key = hits[0].object.userData?.agentKey as AgentKey | undefined;
        return key ?? null;
      }
      return null;
    };

    const onDown = (e: PointerEvent) => {
      dragStartX = e.clientX;
      dragBaseYaw = orbitTargetRef.current;
      moved = false;
    };
    const onMove = (e: PointerEvent) => {
      if (dragStartX !== null) {
        const dx = e.clientX - dragStartX;
        if (Math.abs(dx) > 4) moved = true;
        const clamped = Math.max(-0.55, Math.min(0.55, dragBaseYaw + dx * 0.004));
        setOrbitOffset(clamped);
        return;
      }
      const hit = pickAgent(e.clientX, e.clientY);
      setHovered(hit);
    };
    const onUp = (e: PointerEvent) => {
      if (dragStartX !== null && !moved) {
        const hit = pickAgent(e.clientX, e.clientY);
        if (hit) onSelectRef.current(hit);
      }
      dragStartX = null;
    };

    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    // Animate people and status halos directly in WebGL; React is not in the frame loop.
    let raf = 0;
    const t0 = performance.now();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = (performance.now() - t0) * 0.001;
      currentYaw += (orbitTargetRef.current - currentYaw) * 0.12;
      updateCamera(width, height, currentYaw);

      const curStates = statesRef.current;
      const curSel = selectedRef.current;
      const curSpeaker = activeSpeakerRef.current;

      for (let i = 0; i < AGENT_KEYS.length; i++) {
        const k = AGENT_KEYS[i];
        const rig = rigs[k];
        const st = curStates[k]?.state ?? "not in use";
        const isSel = curSel === k;
        const isSpeaking = curSpeaker === k || st === "waiting for the candidate";
        const isBusy = st === "generating" || st === "thinking";

        // Ring colour & pulse
        const col = STATE_COLOR[st];
        rig.ringMat.color.set(col);
        rig.ringMat.emissive.set(col);
        rig.ringMat.emissiveIntensity = isSel || isSpeaking ? 0.85 : isBusy ? 0.45 + 0.35 * Math.sin(t * 4) : 0.25;
        const ringScale = isSel ? 1.18 : isSpeaking ? 1.06 + 0.06 * Math.sin(t * 3.5) : 1.0;
        rig.ring.scale.setScalar(ringScale);

        // Tactile clay character animation
        const bob = isBusy
          ? Math.sin(t * 6 + i) * 0.06
          : isSpeaking
            ? Math.sin(t * 3.2 + i) * 0.045
            : Math.sin(t * 1.5 + i * 1.2) * 0.015;
        rig.body.position.y = rig.baseY + bob;
        rig.leftArm.rotation.x = isBusy ? -0.7 + Math.sin(t * 10 + i) * 0.2 : -0.7;
        rig.rightArm.rotation.x = isBusy ? -0.7 - Math.sin(t * 10 + i) * 0.2 : -0.7;
        rig.body.rotation.y = isSpeaking ? Math.sin(t * 1.8) * 0.14 : 0;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className="wo-office-visual"
      role="region"
      aria-label="3D virtual office"
    >
      <div ref={wrapRef} className={`wo-office-3d ${displayOnly ? "display-only" : hovered ? "hovering" : ""}`}>
        <canvas ref={canvasRef} className="wo-3d-canvas" aria-label="Open glass office with five AI colleagues" />
        {!webglOk && <div className="wo-3d-fallback" aria-hidden="true">3D view unavailable</div>}
      </div>
      {!displayOnly && <div className="wo-agent-rail" role="group" aria-label="Select a workplace agent">
        {AGENT_KEYS.map(k => {
          const meta = AGENT_META[k];
          const st = states[k]?.state ?? "not in use";
          return (
            <button key={k} type="button" className={`wo-agent-stop${selected === k ? " active" : ""}${activeSpeakerKey === k ? " speaking" : ""}`} onClick={() => onSelect(k)} aria-pressed={selected === k}>
              <i className="wo-dot" style={{ background: STATE_COLOR[st] }} />
              <span>{meta.short}</span>
            </button>
          );
        })}
        <span className="wo-3d-hint">Drag to look around</span>
        {Math.abs(orbitOffset) > 0.02 && <button type="button" className="wo-3d-reset" onClick={() => setOrbitOffset(0)}>Reset view</button>}
      </div>}
    </div>
  );
}
