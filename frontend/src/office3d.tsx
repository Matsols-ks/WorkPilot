// Phase 4.1+ — Interactive 3D Isometric Clay Virtual Office (Three.js)
// Renders a tactile miniature 3D isometric office with 5 distinct clay-styled
// agents, desks, presentation monitor wall, lounge sofa, round meeting tables,
// plants, live status rings, and 3D-projected speech bubbles + name pills.
import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { Event, Session } from "./types";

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
    icon: "🧭",
  },
  manager_agent: {
    label: "Manager Agent",
    short: "Manager",
    room: "Manager Office",
    role: "Assigns tasks, challenges decisions",
    color: "#F59E0B",
    hair: "#D97706",
    icon: "📋",
  },
  teammate_agent: {
    label: "Teammate Agent",
    short: "Teammate",
    room: "Team Workspace",
    role: "Raises dependencies, negotiates deadlines",
    color: "#3B82F6",
    hair: "#2563EB",
    icon: "🛠️",
  },
  client_agent: {
    label: "Client Agent",
    short: "Client",
    room: "Client Room",
    role: "Demands commitments, escalates concerns",
    color: "#FB7185",
    hair: "#E11D48",
    icon: "🤝",
  },
  evaluator_agent: {
    label: "Evaluator Agent",
    short: "Evaluator",
    room: "Evaluator Room",
    role: "Independent scoring of your work",
    color: "#10B981",
    hair: "#059669",
    icon: "📊",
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
  scenario_director: { x: -2.4, y: 0.25, z: -2.3, rotY: 0.5, seated: false },
  manager_agent: { x: -0.3, y: 0.25, z: -1.1, rotY: 0.2, seated: true, glasses: true },
  teammate_agent: { x: 1.7, y: 0.25, z: 0.25, rotY: -0.35, seated: true },
  client_agent: { x: 3.45, y: 0.25, z: 1.55, rotY: -0.8, seated: true },
  evaluator_agent: { x: -2.6, y: 0.25, z: 1.75, rotY: 0.7, seated: true, glasses: true },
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

  const skin = clayMat("#FDE68A", 0.55);
  const shirt = clayMat(meta.color, 0.52);
  const hair = clayMat(meta.hair, 0.55);

  // Legs (standing or seated)
  const legMat = clayMat("#334155", 0.65);
  if (!coord.seated) {
    for (const lx of [-0.11, 0.11]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.48, 12), legMat);
      leg.position.set(lx, 0.24, 0);
      leg.castShadow = true;
      body.add(leg);
    }
  }

  // Torso (rounded clay capsule look)
  const torsoY = coord.seated ? 0.32 : 0.68;
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.26, 0.52, 18), shirt);
  torso.position.y = torsoY;
  torso.castShadow = true;
  body.add(torso);

  // Head
  const headY = torsoY + 0.48;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 24, 24), skin);
  head.position.y = headY;
  head.castShadow = true;
  body.add(head);

  // Hair cap + bun/tuft
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.265, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.55),
    hair,
  );
  hairCap.position.set(0, headY + 0.03, -0.02);
  hairCap.rotation.x = -0.25;
  hairCap.castShadow = true;
  body.add(hairCap);

  const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), hair);
  tuft.position.set(0, headY + 0.27, -0.08);
  tuft.castShadow = true;
  body.add(tuft);

  // Eyes
  const eyeMat = clayMat("#0F172A", 0.2);
  for (const ex of [-0.085, 0.085]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), eyeMat);
    eye.position.set(ex, headY + 0.01, 0.23);
    body.add(eye);
  }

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
  currentEvent,
  session,
  onFocusReply,
  onInspectAgent,
}: {
  selected: AgentKey | null;
  onSelect: (k: AgentKey) => void;
  states: Record<AgentKey, { state: AgentState; note: string }>;
  activeSpeakerKey: AgentKey | null;
  currentEvent: Event | null;
  session: Session | null;
  onFocusReply?: () => void;
  onInspectAgent?: (k: AgentKey) => void;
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

  const [coords, setCoords] = useState<Record<AgentKey, { x: number; y: number; topY: number }>>({
    scenario_director: { x: 26, y: 34, topY: 16 },
    manager_agent: { x: 46, y: 40, topY: 22 },
    teammate_agent: { x: 64, y: 52, topY: 34 },
    client_agent: { x: 78, y: 66, topY: 48 },
    evaluator_agent: { x: 28, y: 70, topY: 52 },
  });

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
    const hemi = new THREE.HemisphereLight(0xffffff, 0xdbeafe, 1.15);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffbeb, 1.3);
    sun.position.set(10, 16, 11);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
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
      const viewSize = 5.25;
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

    // 1. Floor plinth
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

    const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(10.85, 0.22, 8.85), clayMat("#DCE3EE", 0.75));
    basePlinth.position.y = -0.11;
    basePlinth.receiveShadow = true;
    world.add(basePlinth);

    // 2. Scenario Director presentation wall & big live chart display
    const wall = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.35, 0.18), clayMat("#FFFFFF", 0.5));
    wall.position.set(-2.3, 1.42, -3.55);
    wall.castShadow = true;
    wall.receiveShadow = true;
    world.add(wall);

    const tvFrame = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.5, 0.1), clayMat("#1E293B", 0.35));
    tvFrame.position.set(-2.3, 1.55, -3.42);
    world.add(tvFrame);

    const tvScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.55, 1.32),
      new THREE.MeshBasicMaterial({ map: makeChartTexture() }),
    );
    tvScreen.position.set(-2.3, 1.55, -3.36);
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

    // Animation loop + 3D-to-2D overlay coordinate projection
    let raf = 0;
    let frameCount = 0;
    const t0 = performance.now();
    const tmp = new THREE.Vector3();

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

      // Sync projected 2D overlay coords every 2 frames to keep React ultra-light
      frameCount++;
      if (frameCount % 2 === 0 || frameCount === 1) {
        const next: Record<AgentKey, { x: number; y: number; topY: number }> = {
          scenario_director: { x: 26, y: 34, topY: 16 },
          manager_agent: { x: 46, y: 40, topY: 22 },
          teammate_agent: { x: 64, y: 52, topY: 34 },
          client_agent: { x: 78, y: 66, topY: 48 },
          evaluator_agent: { x: 28, y: 70, topY: 52 },
        };
        for (const k of AGENT_KEYS) {
          const pos = STATIONS[k];
          tmp.set(pos.x, pos.y + 0.1, pos.z).project(camera);
          const sx = ((tmp.x + 1) / 2) * 100;
          const sy = ((1 - tmp.y) / 2) * 100;
          tmp.set(pos.x, pos.y + (pos.seated ? 1.6 : 1.55), pos.z).project(camera);
          const topY = ((1 - tmp.y) / 2) * 100;
          next[k] = {
            x: Math.max(8, Math.min(92, sx)),
            y: Math.max(12, Math.min(92, sy)),
            topY: Math.max(6, Math.min(78, topY)),
          };
        }
        setCoords(next);
      }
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

  // Active speech bubble target
  const bubbleKey: AgentKey | null = activeSpeakerKey ?? (session ? null : "scenario_director");
  const bubbleCoord = bubbleKey ? coords[bubbleKey] : null;
  const bubbleMeta = bubbleKey ? AGENT_META[bubbleKey] : null;

  return (
    <div
      ref={wrapRef}
      className={`wo-office-3d ${hovered ? "hovering" : ""}`}
      role="region"
      aria-label="Interactive 3D virtual office"
    >
      <canvas ref={canvasRef} className="wo-3d-canvas" />

      {/* Accessible + fallback SVG layer aligned with projected 3D stations */}
      <svg viewBox="0 0 1000 560" className="wo-office-svg" aria-label="Virtual office agent stations">
        {!webglOk && (
          <g>
            <polygon points="180,95 850,95 760,480 90,480" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="3" />
            <rect x="240" y="34" width="290" height="80" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
            <rect x="260" y="46" width="250" height="56" rx="6" fill="#1E293B" />
          </g>
        )}
        {AGENT_KEYS.map(k => {
          const c = coords[k];
          const meta = AGENT_META[k];
          const st = states[k]?.state ?? "not in use";
          const cx = c.x * 10;
          const cy = (c.y - 6) * 5.6;
          return (
            <g
              key={k}
              className={`wo-avatar clickable${selected === k ? " sel" : ""}`}
              role="button"
              aria-label={`${meta.label}: ${st}`}
              tabIndex={0}
              onClick={() => onSelect(k)}
              onKeyUp={e => {
                if (e.key === "Enter" || e.key === " ") onSelect(k);
              }}
            >
              <circle
                cx={cx}
                cy={cy}
                r={32}
                fill={webglOk ? "transparent" : meta.color}
                opacity={webglOk ? 0.01 : 0.85}
                stroke={selected === k ? meta.color : "transparent"}
                strokeWidth={2}
              />
            </g>
          );
        })}
      </svg>

      {/* Crisp 3D-projected agent pills */}
      {AGENT_KEYS.map(k => {
        const c = coords[k];
        const meta = AGENT_META[k];
        const st = states[k]?.state ?? "not in use";
        const isSel = selected === k;
        const isWait = st === "waiting for the candidate" || activeSpeakerKey === k;
        return (
          <button
            key={k}
            type="button"
            className={`wo-3d-pill ${isSel ? "sel" : ""} ${isWait ? "waiting" : ""}`}
            style={{ left: `${c.x}%`, top: `${c.y}%` }}
            onClick={() => onSelect(k)}
          >
            <i className="wo-dot" style={{ background: STATE_COLOR[st] }} />
            <span className="wo-3d-pill-name">{meta.short}</span>
            <span className="wo-3d-pill-tag">{k === "scenario_director" ? "DIRECTOR" : "AGENT"}</span>
          </button>
        );
      })}

      {/* Floating NEEDS YOU speech bubble above the active speaking agent */}
      {bubbleKey && bubbleCoord && bubbleMeta && (
        <div
          className="wo-speech-bubble"
          style={{
            left: `${Math.max(24, Math.min(76, bubbleCoord.x))}%`,
            top: `${Math.max(24, bubbleCoord.topY - 2)}%`,
          }}
        >
          <div className="wo-sb-head">
            <span className="wo-sb-badge">{currentEvent ? "NEEDS YOU" : "LOUNGE"}</span>
            <strong>{currentEvent ? currentEvent.speaker : bubbleMeta.label}</strong>
          </div>
          <p className="wo-sb-text">
            {currentEvent
              ? currentEvent.text.slice(0, 125) + (currentEvent.text.length > 125 ? "…" : "")
              : "All 5 workplace agents are stationed here. Start a simulation below to collaborate."}
          </p>
          <div className="wo-sb-actions">
            <button
              type="button"
              className="wo-sb-btn ghost"
              onClick={() => (onInspectAgent ? onInspectAgent(bubbleKey) : onSelect(bubbleKey))}
            >
              Inspect
            </button>
            {currentEvent && onFocusReply && (
              <button type="button" className="wo-sb-btn primary" onClick={onFocusReply}>
                Reply
              </button>
            )}
          </div>
        </div>
      )}

      {/* Subtle 3D view controls */}
      <div className="wo-3d-controls">
        <span className="wo-3d-hint">Drag to rotate 3D office · Click any agent</span>
        {Math.abs(orbitOffset) > 0.02 && (
          <button type="button" className="wo-3d-reset" onClick={() => setOrbitOffset(0)}>
            Reset view
          </button>
        )}
      </div>
    </div>
  );
}
