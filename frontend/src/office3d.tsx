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
    ctx.fillText("WORKPILOT    /    OPERATIONS", 34, 52);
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

type Person = AgentKey | "you";
const people: Person[] = [...AGENT_KEYS, "you"];
// All meeting points lie in the unobstructed aisle between the workstations.
const stations: Record<Person, [number, number, number]> = {
  manager_agent: [-3.65, -.85, -2.9], teammate_agent: [3.65, -.85, 2.9],
  scenario_director: [-1.1, -2.6, .55], evaluator_agent: [-5.45, 1.35, 1.35],
  client_agent: [5.45, 1.35, -1.35], you: [0, 1.42, .25],
};
const tones = ["#C98762","#8F5D48","#E2B394","#A86F54","#D49A76","#BC805D"];
const hairColors = ["#442c36","#292132","#56352a","#271f30","#655047","#242339"];

function block(parent: THREE.Object3D, size: number[], pos: number[], color: string) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), clayMat(color));
  mesh.position.fromArray(pos);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function pivot(parent: THREE.Object3D, x: number, y: number, z: number) {
  const g = new THREE.Group();
  g.position.set(x,y,z);
  parent.add(g);
  return g;
}

function character(world: THREE.Group, key: Person, index: number) {
  const [x,z,yaw] = stations[key];
  const root = pivot(world,x,.26,z);
  root.rotation.y = yaw;
  const body = pivot(root,0,0,0);
  const color = key === "you" ? "#5d63e8" : AGENT_META[key].color;
  const skin = tones[index], hair = hairColors[index];
  const orb = (p: THREE.Group, xyz: number[], scale: number[], c: string) => {
    const o = new THREE.Mesh(new THREE.SphereGeometry(1,16,12),clayMat(c));
    o.position.fromArray(xyz); o.scale.fromArray(scale); o.castShadow = true; p.add(o);
    return o;
  };
  const limb = (p: THREE.Group, y: number, r: number, len: number, c: string) => {
    const m = personCapsule(r,len,clayMat(c));
    m.position.y = y; m.castShadow = true; p.add(m); return m;
  };
  const legs = [], arms = [], elbows = [], knees = [];
  for (const side of [-1,1]) {
    const hip = pivot(body,side*.108,.79,0);
    legs.push(hip);
    limb(hip,-.17,.102,.22,"#354155");
    const knee = pivot(hip,0,-.36,0);
    knees.push(knee);
    limb(knee,-.17,.084,.22,"#354155");
    orb(knee,[0,-.355,.044],[.103,.075,.17],"#1e293b");
    const shoulder = pivot(body,side*.249,1.245,0);
    arms.push(shoulder);
    limb(shoulder,-.123,.09,.16,color);
    const elbow = pivot(shoulder,0,-.29,0);
    elbows.push(elbow);
    limb(elbow,-.111,.067,.135,skin);
    orb(elbow,[0,-.26,0],[.074,.091,.07],skin);
  }
  limb(body,1.055,.24,.23,color).scale.z = .72;
  limb(body,1.37,.098,.12,skin);
  orb(body,[0,1.315,.04],[.159,.042,.12],"#fff");
  block(body,[.102,.123,.017],[.104,1.14,.162],"#fff");
  block(body,[.078,.027,.018],[.104,1.161,.174],"#354155");
  const head = pivot(body,0,1.6,0);
  orb(head,[0,0,0],[.236,.273,.217],skin);
  orb(head,[0,.143,-.046],[.254,.175,.232],hair);
  orb(head,[-.095,.148,.116],[.149,.089,.091],hair);
  if (index === 0 || index === 3) orb(head,[0,.212,-.19],[.143,.146,.145],hair);
  if (index === 2) orb(head,[.18,.12,-.03],[.11,.19,.19],hair);
  for (const side of [-1,1]) {
    orb(head,[side*.225,-.025,0],[.046,.065,.047],skin);
    orb(head,[side*.09,0,.203],[.021,.029,.018],"#172033");
    if (index === 1 || index === 4) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(.068,.009,6,18),clayMat("#172033"));
      rim.position.set(side*.085,0,.211); head.add(rim);
    }
  }
  orb(head,[0,-.048,.211],[.031,.033,.032],skin);
  const mouth = orb(head,[0,-.109,.2],[.05,.013,.012],"#673b3a");
  const ring = new THREE.Mesh(new THREE.RingGeometry(.405,.455,48),new THREE.MeshBasicMaterial({color}));
  ring.rotation.x = -Math.PI/2; ring.position.y = .013; root.add(ring);
  const shade = orb(root,[0,.003,0],[.34,.004,.23],"#26334a");
  shade.material.transparent = true; shade.material.opacity = .14;
  root.traverse(o => { o.userData.agentKey = key; });
  return {root,body,head,legs,arms,knees,elbows,mouth,ring, stride:0, pace:0};
}

export interface OfficeCue { visit:boolean; urgent:boolean; turn:number; replying:boolean }

export function Office3DScene({
  selected,
  onSelect,
  states,
  activeSpeakerKey,
  cue, displayOnly = false,
}: {
  selected: AgentKey | null;
  onSelect: (k: AgentKey) => void;
  states: Record<AgentKey, { state: AgentState; note: string }>;
  activeSpeakerKey: AgentKey | null;
  cue: OfficeCue;
  displayOnly?: boolean;
}) {
  const cueRef = useRef(cue);
  cueRef.current = cue;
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
    const d = 13;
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
      const viewSize = Math.max(4.42 + Math.abs(yaw)*3, 8.87 / aspect);
      camera.left = -viewSize * aspect;
      camera.right = viewSize * aspect;
      camera.top = viewSize;
      camera.bottom = -viewSize;
      camera.updateProjectionMatrix();
      const angle = Math.PI / 2 - .105 + yaw;
      camera.position.set(Math.cos(angle) * baseCamDist, 9.8, Math.sin(angle) * baseCamDist);
      camera.lookAt(0, 1.93, 0);
    };

    // World group
    const world = new THREE.Group();
    scene.add(world);

    // Open-front studio with a continuous central circulation aisle.
    const navy = "#354155", white = "#f8fafd", trim = "#cbd5e1";
    const box = (s:number[], p:number[], c:string) => block(world,s,p,c);
    const floor = box([16,.27,8.2],[0,.115,0],white);
    floor.material.map = makeGridTexture();
    floor.material.map.repeat.set(2,1);
    box([16.05,.09,8.25],[0,-.05,0],navy);
    const glass = new THREE.MeshStandardMaterial({color:"#b2d6eb",transparent:true,opacity:.22,depthWrite:false});
    for (const side of [-1,1]) {
      const panel = box([.04,3.55,8],[side*7.93,2,0],white);
      panel.material = glass; panel.castShadow = false;
      box([.09,.09,8],[side*7.93,3.8,0],navy);
      for(const z of [-4,-1.3,1.3,4]) box([.075,3.6,.075],[side*7.93,2,z],navy);
      box([5.7,3.55,.13],[side*5.08,2,-4],"#c9e0ef");
      // Skyline behind the window frames.
      for(let i=0;i<12;i++){
        const h=.65+1.3*Math.abs(Math.sin(i*4.3));
        box([.43,h,.04],[side*(2.48+i*.467),.25+h/2,-3.91],i%2 ? "#aec5db":"#b6cee0");
      }
      for(let i=0;i<5;i++) box([.074,3.62,.09],[side*(2.23+i*1.42),2,-3.82],navy);
      box([5.71,.1,.12],[side*5.07,3.77,-3.83],navy);
      box([5.68,.12,.24],[side*5.07,.52,-3.77],white);
      // Storage and book spines.
      box([1.66,1.22,.61],[side*6.56,.86,-3.25],white);
      for(let i=0;i<3;i++){
        box([.48,.95,.045],[side*6.56+(i-1)*.53,.84,-2.93],trim);
        box([.17,.04,.05],[side*6.56+(i-1)*.53,1.15,-2.89],navy);
      }
      for(let i=0;i<5;i++) box([.11,.32+i%3*.065,.27],[side*6.56+i*.125-.35,1.64+i%3*.0325,-3.2],[navy,"#5d63e8",trim][i%3]);
      world.add(buildPlant(side*7.14,-1.9,1.58),buildPlant(side*7.18,3.18,1.35));
      const x=side*3.65;
      box([3.88,.025,2.54],[x,.265,-1.76],"#dbe4f0");
      world.add(buildDesk(3.02,1.2,x,-1.87),buildMonitor(x,1.15,-2.08,0,side<0?"#5d63e8":"#3b82f6"));
      box([.81,.035,.28],[x,1.174,-1.48],navy);
      for(let i=0;i<4;i++) box([.44+i%2*.19,.028,.009],[x-.06,1.4+i*.086,-2.045],white);
      box([.51,.72,.83],[x+side*1.12,.62,-1.9],trim);
      const sprout = buildPlant(x+side*1.14,-1.97,.62); sprout.position.y=1.16; world.add(sprout);
      for(let i=0;i<3;i++) box([.5,.042,.36],[x-side*1.04,1.18+i*.044,-1.7],i===1?navy:white);
      // Upholstered corner benches and low tables.
      box([3.65,.025,2.62],[side*5.43,.269,1.75],"#cdd8ea");
      box([.94,.46,2.29],[side*6.75,.53,1.48],navy);
      box([.23,.9,2.32],[side*7.12,.92,1.48],"#64748b");
      for(const z of [.95,2.05]) box([.76,.18,1.04],[side*6.66,.84,z],"#98a9c3");
      world.add(buildDesk(1.15,1.64,side*4.4,1.52));
      box([.54,.034,.67],[side*4.38,1.17,1.42],white);
      box([.12,.035,.61],[side*4.5,1.192,1.42],"#6366f1");
      world.add(buildChair(side*4.4,2.75,Math.PI));
    }
    box([4.43,3.62,.24],[0,2,-3.93],navy);
    for(let i=0;i<20;i++) box([.072,3.5,.055],[-2.09+i*.22,2,-3.78],"#536173");
    box([3.09,1.78,.14],[0,2.4,-3.66],"#172033");
    const display = new THREE.Mesh(new THREE.PlaneGeometry(2.91,1.59),new THREE.MeshBasicMaterial({map:makeChartTexture()}));
    display.position.set(0,2.4,-3.58); world.add(display);
    // Candidate's workbench.
    world.add(buildDesk(2.48,.91,0,2.54),buildMonitor(.49,1.15,2.62,Math.PI));
    box([.68,.04,.24],[.41,1.18,2.25],navy);
    box([.53,.04,.35],[-.68,1.18,2.53],"#5d63e8");
    box([.47,.022,.31],[-.68,1.21,2.53],white);
    const rigs = Object.fromEntries(people.map((key,i)=>[key,character(world,key,i)])) as Record<Person,ReturnType<typeof character>>;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastTime=0, interaction="", arrivedAt=0;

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

      const curSel = selectedRef.current;
      const curSpeaker = activeSpeakerRef.current;
      const dt = Math.min(.06,t-lastTime);
      lastTime=t;
      const {visit,urgent,turn,replying} = cueRef.current;
      const partner = curSpeaker;
      const next = [partner,visit,turn].join("/");
      if (interaction!==next) { interaction=next; arrivedAt=0; }
      const meeting = partner && partner!=="scenario_director";
      const still = reduced.matches;
      const user = rigs.you;
      const facing = partner ? rigs[partner].root.position : null;
      const close = !!facing && user.root.position.distanceTo(facing)<1.81;
      if(close && !arrivedAt) arrivedAt=t;
      for(const [i,k] of people.entries()){
        const rig = rigs[k], pos = rig.root.position;
        const [hx,hz,homeYaw] = stations[k];
        const engaged = k===partner || (k==="you" && !!partner);
        let x=hx,z=hz;
        if(meeting && k==="you" && visit){ x=-2.29; z=-.43; }
        if(meeting && k===partner && !visit){
          x=Math.sign(hx)*1.35; z=1.02;
        }
        // Follow the aisle around each side table, including mid-walk reversals.
        if (!still && (k==="client_agent" || k==="evaluator_agent")) {
          const side=Math.sign(hx), lateral=Math.abs(pos.x);
          if (engaged) {
            if (lateral>5.3 && pos.z>.14) { x=hx; z=.1; }
            else if (lateral>3.3) { x=side*3.25; z=.1; }
          } else if (lateral<5.41) {
            x=lateral<3.2 ? side*3.25 : hx;
            z=.1;
          }
        }
        const dx=x-pos.x,dz=z-pos.z,dist=Math.hypot(dx,dz);
        const walking = dist>.025 && !still;
        let yaw=homeYaw;
        const target=k==="you"?facing:user.root.position;
        if(walking){
          yaw=Math.atan2(dx,dz);
          const speed=Math.min(urgent && engaged?2.95:2.05,Math.sqrt(10*dist));
          const step=Math.min(dist,speed*dt);
          pos.x+=step*dx/dist; pos.z+=step*dz/dist;
          rig.stride+=step*5.6;
        } else {
          pos.set(x,.26,z);
          if(engaged && target) yaw=Math.atan2(target.x-pos.x,target.z-pos.z);
        }
        const delta=yaw-rig.root.rotation.y;
        rig.root.rotation.y+=Math.atan2(Math.sin(delta),Math.cos(delta))*(still?1:1-Math.exp(-dt*10));
        rig.pace=THREE.MathUtils.damp(rig.pace,walking?1:0,13,dt);
        const beat=still?0:Math.sin(rig.stride)*rig.pace;
        const speaking=engaged && !walking && !still &&
          (k==="you" ? replying : !replying && (close || !meeting) && (!arrivedAt || t-arrivedAt<8));
        const wave=still?0:Math.sin(t*3.2+i);
        const working=!engaged && !walking && k!=="scenario_director";
        rig.body.position.y=still?0:Math.abs(beat)*.042+wave*.009;
        rig.head.rotation.x= speaking ? .085*wave : working ? .13 : 0;
        rig.head.rotation.y=walking?0:wave*.065;
        rig.mouth.scale.y=speaking?.013+.032*Math.abs(Math.sin(t*11)):.012;
        for(let j=0;j<2;j++){
          const swing=beat*(j?1:-1);
          rig.legs[j].rotation.x=swing*.51;
          rig.knees[j].rotation.x=Math.max(0,-swing)*.52;
          const gesture=speaking && j===1;
          const angle=walking?-swing*.44:gesture?-.81+wave*.27:working?-.49:-.1;
          rig.arms[j].rotation.x=THREE.MathUtils.damp(rig.arms[j].rotation.x,angle,12,dt);
          rig.arms[j].rotation.z=gesture?.41*(j?1:-1):0;
          rig.elbows[j].rotation.x=gesture?-1.05:working?-1.12+(still?0:.09*Math.sin(t*7+j*3+i)):-.24;
        }
        rig.ring.visible=k==="you" || k===curSel || k===partner;
        rig.ring.scale.setScalar(speaking?1.08+wave*.07:1);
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
      world.traverse(obj => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          for (const mat of [obj.material].flat()) { mat.map?.dispose(); mat.dispose(); }
        }
      });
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
        <canvas ref={canvasRef} className="wo-3d-canvas" onDoubleClick={() => setOrbitOffset(0)} aria-label="You in purple and five colleagues in a glass office. Double click to reset view." />
        {!webglOk && <div className="wo-3d-fallback" aria-hidden="true">3D view unavailable</div>}
      </div>
    </div>
  );
}
