// Motor 3D de Mimi World (Three.js). Una sola función startGame3d(def) que
// monta el lugar: suelo, paredes, muebles, estaciones de acción, mascotas
// que pasean, avatar blocky con cara, HUD de necesidades y corazones.

import * as THREE from 'three';
import { loadState, saveState, refreshHearts, getNeeds, clamp } from './storage';
import { DECOR_ITEMS, decorById, ITEM_FUNC, SECTION_LABELS, type DecorSection } from './decor';

export interface StationDef {
  id: string
  label: string
  x: number
  z: number
  floor?: number
  need: 'hunger' | 'energy' | 'happy'
  boost: number
  anim: 'eat' | 'sleep' | 'dance' | 'sit'
  msgs: string[]
}

export interface Prop {
  kind: 'box' | 'cyl' | 'cone' | 'sphere' | 'plane' | 'text' | 'torus'
  args: number[] // medidas; plane usa [w,h] y rot; text usa [fontSize]
  color: string
  pos: [number, number, number]
  rot?: [number, number, number]
  text?: string
  trans?: boolean // plane: transparente (por defecto true)
  twoSided?: boolean // box: material de doble cara
  tag?: string // grupo movible (ej: 'ambulance')
}

export interface NpcDef {
  name: string
  parts: Record<string, string>
  x: number
  z: number
  wander: [number, number][]
  msgs: string[]
}

export interface VehicleDef {
  id: string
  label: string
  x: number // punto de abordaje
  z: number
  tag: string
  dx: number // recorrido al conducir
  dz: number
  msgs: string[]
}

export interface PetDef {
  id: string
  name: string
  color: string
  x: number
  z: number
  wander: [number, number][]
  msgs: string[]
}

export interface FloorDef {
  y: number
  minX: number
  maxX: number
  minZ: number
  maxZ: number
}

export interface Lift {
  id: string
  label: string
  from: number // planta de origen
  to: number // planta de destino
  base: [number, number] // punto de espera (x, z) en la planta de origen
  dest: [number, number] // punto de llegada en la planta destino
  yFrom: number
  yTo: number
  msgs: string[]
}

export interface Loc3 {
  id: string
  name: string
  emoji: string
  sky: string
  ground: { w: number; d: number; color: string }
  props: Prop[]
  stations: StationDef[]
  pets: PetDef[]
  lifts?: Lift[]
  floors?: FloorDef[]
  exits?: { label: string; x: number; z: number; to: string }[]
  fog?: [number, number]
  water?: { z: number }
  doors?: { x: number; z: number; r: number; label: string }[]
  npcs?: NpcDef[]
  vehicles?: VehicleDef[]
  bedSpot?: { x: number; z: number; y: number }
  spawns: [number, number][]
  cam?: [number, number, number]
  lookAt?: [number, number, number]
  night?: boolean
}

const SKIN: Record<string, string> = { claro: '#ffd9b3', moreno: '#e6b17e', oscura: '#9b6a45', verde: '#a9e5a0', azul: '#9fc7f0', robot: '#d8dbe8' };
const HAIR: Record<string, string> = { castano: '#7a5230', negro: '#2f2a3a', rubio: '#e9c46a', rojo: '#c96a3b', rizos: '#4a3122', coleta: '#8a4b2f', morado: '#9d5bd2', melarosa: '#ff8fb1' };
const CLOTH: Record<string, string> = { camiseta: '#f4f5f8', sudadera: '#b18cff', vestido: '#ff9ec4', uniforme: '#3f6fd8', chaqueta: '#4c4a6b', estrella: '#ff6b6b', vaqueros: '#f4f5f8', chandal: '#3a3a44', pijama: '#a8c8f0', abrigo: '#ff8a3c' };
// pantalón por prenda (por defecto piernas color piel)
const LEGS: Record<string, string> = { vaqueros: '#4a76bd', chandal: '#3a3a44', pijama: '#7fa8d8', abrigo: '#5a5a72', uniforme: '#3f4a63' };

interface Char {
  group: THREE.Group; avatarId: string; name: string; parts: Record<string, string>;
  armL: THREE.Group; armR: THREE.Group; legL: THREE.Group; legR: THREE.Group;
  faceOpen: THREE.Mesh; faceClosed: THREE.Mesh;
  x: number; z: number; dir: number; idleNext: number; swimming?: boolean; inDoor?: boolean; floor: number;
  walkTo?: { x: number; z: number; after?: () => void };
  action?: {
    type: string; until: number; dur: number;
    bed?: { x: number; z: number; y: number };
    back?: { x: number; z: number };
    ride?: { base: [number, number]; dest: [number, number]; yFrom: number; yTo: number; to: number; waved: boolean };
  };
}

interface Pet {
  group: THREE.Group; tag: THREE.Sprite; def: PetDef;
  x: number; z: number; dir: number; target: [number, number]; nextMove: number;
  legF: THREE.Group; legB: THREE.Group; tail: THREE.Mesh;
}

export function startGame3d(def: Loc3, mount: HTMLElement, hud: HTMLElement) {
  const state = loadState();
  refreshHearts(state.hearts);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(def.sky);
  const fogRange = def.fog ?? [30, 62];
  scene.fog = new THREE.Fog(def.sky, fogRange[0], fogRange[1]);

  const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.1, 400);
  const camPos = def.cam ?? [1.5, 13, 17.5];
  const camLook = def.lookAt ?? [0, 1, -1.5];

  // ---------- plantas ----------
  const FLOORS = def.floors ?? [];
  const floorY = (f: number) => FLOORS[f]?.y ?? 0;

  // ---------- camara orbital libre ----------
  const lookV = new THREE.Vector3(...camLook);
  const off0 = new THREE.Vector3(...camPos).sub(lookV);
  let camDist = off0.length();
  let camYaw = Math.atan2(off0.x, off0.z);
  let camPitch = Math.asin(Math.max(-0.95, Math.min(0.95, off0.y / camDist)));
  let yawTween: { from: number; to: number; t0: number; dur: number } | null = null;

  function applyCam() {
    const cp = Math.cos(camPitch);
    camera.position.set(
      lookV.x + Math.sin(camYaw) * cp * camDist,
      lookV.y + Math.sin(camPitch) * camDist,
      lookV.z + Math.cos(camYaw) * cp * camDist,
    );
    camera.lookAt(lookV);
  }
  applyCam();

  let viewIdx = 0;
  function nextView() {
    viewIdx = (viewIdx + 1) % 4;
    yawTween = { from: camYaw, to: camYaw + Math.PI / 2, t0: performance.now(), dur: 800 };
    beep(600, 0.06, 'triangle', 0.025);
  }

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'v' || ev.key === 'V') nextView();
  });

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  mount.appendChild(renderer.domElement);

  // luz cálida tipo aula acogedora: emisferio cremoso + sol suave + ambiental
  const hemi = new THREE.HemisphereLight('#fff4e2', '#b89a86', 1.32);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffe6c4', 0.95);
  sun.position.set(-6, 12, 6);
  scene.add(sun);
  const amb = new THREE.AmbientLight('#ffedda', 0.32);
  scene.add(amb);

  const mat = (color: string, rough = 0.9, twoSided = false) =>
    new THREE.MeshStandardMaterial({ color, roughness: rough, side: twoSided ? THREE.DoubleSide : THREE.FrontSide });
  const box = (w: number, h: number, d: number, color: string, rough?: number, twoSided?: boolean) =>
    new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, rough ?? 0.9, !!twoSided));

  // ---------- terreno ----------
  const room = new THREE.Group();
  const tagMap: Record<string, (THREE.Mesh | THREE.Sprite)[]> = {};
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(def.ground.w, def.ground.d), mat(def.ground.color, 1));
  ground.rotation.x = -Math.PI / 2;
  room.add(ground);

  for (const p of def.props) {
    let mesh: THREE.Mesh | THREE.Sprite;
    if (p.kind === 'text') {
      mesh = makeTextSprite(p.text ?? '', p.args[0] ?? 40, p.color);
    } else if (p.kind === 'plane') {
      mesh = new THREE.Mesh(new THREE.PlaneGeometry(p.args[0], p.args[1]), new THREE.MeshBasicMaterial({ color: p.color, transparent: p.trans === false ? false : true, opacity: p.trans === false ? 1 : 0.6, side: THREE.DoubleSide }));
    } else if (p.kind === 'box') mesh = box(p.args[0], p.args[1], p.args[2], p.color, undefined, p.twoSided);
    else if (p.kind === 'cyl') mesh = new THREE.Mesh(new THREE.CylinderGeometry(p.args[0], p.args[1], p.args[2], 24), mat(p.color));
    else if (p.kind === 'cone') mesh = new THREE.Mesh(new THREE.ConeGeometry(p.args[0], p.args[1], 14), mat(p.color));
    else if (p.kind === 'sphere') mesh = new THREE.Mesh(new THREE.SphereGeometry(p.args[0], 18, 14), mat(p.color));
    else if ((p.kind as string) === 'torus') mesh = new THREE.Mesh(new THREE.TorusGeometry(p.args[0], p.args[1], 12, 28), mat(p.color));
    else {
      mesh = new THREE.Mesh(new THREE.PlaneGeometry(p.args[0], p.args[1]), new THREE.MeshBasicMaterial({ color: p.color, transparent: true, opacity: 0.6, side: THREE.DoubleSide }));
    }
    mesh.position.set(...p.pos);
    if (p.rot) mesh.rotation.set(...p.rot);
    if (p.tag) (tagMap[p.tag] ??= []).push(mesh);
    room.add(mesh);
  }
  scene.add(room);

  // ---------- sprites de texto ----------
  function makeTextSprite(text: string, size = 40, color = '#3b3552'): THREE.Sprite {
    const pad = 26;
    const cv = document.createElement('canvas');
    const ctx0 = cv.getContext('2d')!;
    ctx0.font = `800 ${size}px system-ui, sans-serif`;
    const w = Math.ceil(ctx0.measureText(text).width) + pad * 2;
    cv.width = w; cv.height = size + pad;
    const ctx = cv.getContext('2d')!;
    ctx.fillStyle = 'rgba(255,255,255,0.94)';
    ctx.strokeStyle = '#e8963a'; ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.roundRect(3, 3, w - 6, size + pad - 6, (size + pad) / 2);
    ctx.fill(); ctx.stroke();
    ctx.font = `800 ${size}px system-ui, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.fillText(text, w / 2, (size + pad) / 2 + 2);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthTest: false }));
    sp.scale.set(w * 0.0125, (size + pad) * 0.0125, 1);
    return sp;
  }

  // ---------- cara ----------
  function faceCanvas(parts: Record<string, string>, closed: boolean): HTMLCanvasElement {
    const cv = document.createElement('canvas');
    cv.width = 256; cv.height = 256;
    const ctx = cv.getContext('2d')!;
    ctx.lineCap = 'round';
    const eyes: [number, number][] = [[86, 100], [170, 100]];
    if (closed || parts.eyes === 'sueno') {
      ctx.strokeStyle = '#3a2f4a'; ctx.lineWidth = 10;
      for (const [x, y] of eyes) { ctx.beginPath(); ctx.arc(x, y, 22, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
    } else if (parts.eyes === 'feliz') {
      ctx.strokeStyle = '#3a2f4a'; ctx.lineWidth = 10;
      for (const [x, y] of eyes) { ctx.beginPath(); ctx.arc(x, y + 10, 22, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); }
    } else if (parts.eyes === 'estrella') {
      ctx.fillStyle = '#ffb300'; ctx.font = '70px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('★', 86, 122); ctx.fillText('★', 170, 122);
    } else {
      for (const [x, y] of eyes) {
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(x, y, 26, 30, 0, 0, 7); ctx.fill();
        ctx.strokeStyle = '#3a2f4a'; ctx.lineWidth = 6; ctx.stroke();
        ctx.fillStyle = '#2f2740'; ctx.beginPath(); ctx.arc(x + 2, y + 4, 13, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + 6, y - 4, 5, 0, 7); ctx.fill();
      }
      if (parts.eyes === 'guino') {
        ctx.strokeStyle = '#3a2f4a'; ctx.lineWidth = 9;
        ctx.beginPath(); ctx.arc(170, 104, 20, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
      }
    }
    ctx.strokeStyle = '#3a2f4a'; ctx.lineWidth = 10;
    const m = parts.mouth;
    if (m === 'abierto' || m === 'boca') {
      ctx.fillStyle = '#2f2740'; ctx.beginPath(); ctx.ellipse(128, 180, m === 'boca' ? 20 : 26, m === 'boca' ? 28 : 34, 0, 0, 7); ctx.fill();
    } else if (m === 'lengua') {
      ctx.beginPath(); ctx.arc(128, 168, 40, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      ctx.fillStyle = '#ff8fa3'; ctx.fillRect(112, 178, 32, 40);
    } else if (m === 'dientes') {
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(128, 164, 42, 0.1 * Math.PI, 0.9 * Math.PI); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(128, 156, 44, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
    }
    if (parts.accessory === 'gafas') {
      ctx.strokeStyle = '#3a2f4a'; ctx.lineWidth = 8;
      for (const [x, y] of eyes) { ctx.beginPath(); ctx.arc(x, y, 38, 0, 7); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(124, 100); ctx.lineTo(132, 100); ctx.stroke();
    }
    return cv;
  }

  // ---------- avatar blocky ----------
  function buildAvatar(av: { id: string; name: string; parts: Record<string, string> }): Char {
    const skin = SKIN[av.parts.skin] ?? '#ffd9b3';
    const hair = HAIR[av.parts.hair] ?? '#7a5230';
    const cloth = CLOTH[av.parts.clothes] ?? '#f4f5f8';
    const g = new THREE.Group();

    const torso = box(0.95, 1, 0.6, cloth);
    torso.position.y = 1.15;
    g.add(torso);
    if (av.parts.clothes === 'vestido') {
      const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.95, 0.7, 18), mat(cloth));
      skirt.position.y = 0.72;
      g.add(skirt);
    }
    const head = box(1.05, 0.95, 0.95, skin);
    head.position.y = 2.12;
    g.add(head);
    const hairTop = box(1.12, 0.42, 1.02, hair);
    hairTop.position.y = 2.62;
    g.add(hairTop);
    if (av.parts.hair === 'coleta' || av.parts.hair === 'rizos') {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 12), mat(hair));
      bun.position.set(0.75, 2.7, -0.1);
      g.add(bun);
    }
    if (av.parts.hair === 'morado' || av.parts.hair === 'negro' || av.parts.hair === 'melarosa') {
      const lockL = box(0.24, 1.1, 0.3, hair); lockL.position.set(-0.6, 1.95, 0.34);
      const lockR = lockL.clone(); lockR.position.x = 0.6;
      g.add(lockL, lockR);
    }
    if (av.parts.clothes === 'abrigo') {
      const faldon = box(1.15, 0.9, 0.78, cloth);
      faldon.position.y = 0.72;
      g.add(faldon);
      const boton = box(0.1, 0.1, 0.1, '#ffd45e');
      boton.position.set(0, 1.35, 0.4);
      g.add(boton);
    }
    if (av.parts.clothes === 'pijama') {
      const estrella = box(0.22, 0.22, 0.06, '#fff');
      estrella.position.set(0.2, 1.35, 0.32);
      g.add(estrella);
    }
    if (av.parts.accessory === 'lazo') {
      const lb = box(0.5, 0.22, 0.18, '#ff6b8a'); lb.position.set(0, 2.9, 0.3);
      g.add(lb);
    }
    if (av.parts.accessory === 'corona') {
      const cr = box(0.7, 0.26, 0.7, '#ffd45e'); cr.position.set(0, 3.0, 0);
      g.add(cr);
    }
    if (av.parts.accessory === 'capa') {
      const cape = box(1, 1.5, 0.1, '#d8505f'); cape.position.set(0, 1.35, -0.42);
      g.add(cape);
    }
    if (av.parts.accessory === 'gorro') {
      const gorro = box(1.16, 0.5, 1.06, '#e8555f'); gorro.position.y = 2.75;
      const pompom = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), mat('#fff'));
      pompom.position.y = 3.1;
      g.add(gorro, pompom);
    }
    if (av.parts.accessory === 'gorroenf') {
      const banda = box(1.12, 0.34, 1.02, '#fffdf6'); banda.position.y = 2.66;
      const cruzV = box(0.14, 0.4, 0.08, '#ff5c5c'); cruzV.position.set(0, 2.68, 0.55);
      const cruzH = box(0.4, 0.14, 0.08, '#ff5c5c'); cruzH.position.set(0, 2.68, 0.55);
      g.add(banda, cruzV, cruzH);
    }
    if (av.parts.accessory === 'bufanda') {
      const scarf = box(1.2, 0.32, 1.12, '#8ae08a'); scarf.position.y = 1.68;
      const tailS = box(0.3, 0.9, 0.16, '#6fce6f'); tailS.position.set(0.42, 1.25, 0.5);
      tailS.rotation.x = 0.25;
      g.add(scarf, tailS);
    }
    if (av.parts.accessory === 'mochila') {
      const pack = box(1, 1.2, 0.45, '#5a8bd8'); pack.position.set(0, 1.5, -0.55);
      const flap = box(1, 0.4, 0.12, '#4a76bd'); flap.position.set(0, 1.95, -0.62);
      g.add(pack, flap);
    }
    const texOpen = new THREE.CanvasTexture(faceCanvas(av.parts, false));
    const texClosed = new THREE.CanvasTexture(faceCanvas(av.parts, true));
    const faceOpen = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.92), new THREE.MeshBasicMaterial({ map: texOpen, transparent: true }));
    faceOpen.position.set(0, 2.1, 0.481);
    const faceClosed = faceOpen.clone() as THREE.Mesh;
    (faceClosed.material as THREE.MeshBasicMaterial) = new THREE.MeshBasicMaterial({ map: texClosed, transparent: true });
    faceClosed.visible = false;
    g.add(faceOpen, faceClosed);

    const mkLimb = (color: string, w: number, h: number) => {
      const grp = new THREE.Group();
      const b = box(w, h, w, color);
      b.position.y = -h / 2;
      grp.add(b);
      return grp;
    };
    const sleeve = ['sudadera', 'uniforme', 'chaqueta'].includes(av.parts.clothes);
    const armL = mkLimb(sleeve ? cloth : skin, 0.26, 0.85);
    armL.position.set(-0.68, 1.6, 0);
    const armR = mkLimb(sleeve ? cloth : skin, 0.26, 0.85);
    armR.position.set(0.68, 1.6, 0);
    g.add(armL, armR);

    const legColor = LEGS[av.parts.clothes] ?? skin;
    const legL = mkLimb(legColor, 0.28, 0.72);
    legL.position.set(-0.26, 0.66, 0);
    const legR = mkLimb(legColor, 0.28, 0.72);
    legR.position.set(0.26, 0.66, 0);
    // zapatos DENTRO del grupo de la pierna -> heredan el paso al andar
    const shoe = box(0.34, 0.2, 0.54, '#fff');
    shoe.position.set(0, -0.62, 0.1);
    legL.add(shoe);
    legR.add(shoe.clone());
    g.add(legL, legR);

    const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.8, 24), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.12 }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.015;
    g.add(shadow);

    return { group: g, avatarId: av.id, name: av.name, parts: av.parts, armL, armR, legL, legR, faceOpen, faceClosed, x: 0, z: 0, dir: 0, floor: 0, idleNext: performance.now() + 4000 + Math.random() * 8000 };
  }

  // ---------- mascotas paseantes ----------
  function buildPet(pd: PetDef): Pet {
    const g = new THREE.Group();
    const body = box(0.9, 0.55, 0.55, pd.color); body.position.y = 0.5;
    const head = box(0.5, 0.5, 0.5, pd.color); head.position.set(0.55, 0.8, 0);
    const earL = box(0.14, 0.3, 0.1, '#7a4a1c'); earL.position.set(0.55, 1.05, -0.15);
    const earR = earL.clone(); earR.position.z = 0.15;
    const snout = box(0.22, 0.18, 0.24, '#fff'); snout.position.set(0.82, 0.72, 0);
    const collar = box(0.16, 0.5, 0.56, '#ff5c8a'); collar.position.set(0.4, 0.72, 0);
    const tail = box(0.4, 0.12, 0.12, pd.color); tail.position.set(-0.62, 0.7, 0); tail.rotation.z = 0.8;
    const legF = new THREE.Group();
    const legB = new THREE.Group();
    const mkLeg = (grp: THREE.Group, x: number, z: number) => {
      const l = box(0.14, 0.34, 0.14, '#7a4a1c');
      l.position.y = -0.14;
      grp.add(l);
      grp.position.set(x, 0.34, z);
    };
    mkLeg(legF, 0.3, 0.22); mkLeg(legF, 0.3, -0.22);
    mkLeg(legB, -0.3, 0.22); mkLeg(legB, -0.3, -0.22);
    g.add(body, head, earL, earR, snout, collar, tail, legF, legB);
    const tag = makeTextSprite(`🐶 ${pd.name}`, 24);
    g.add(tag);
    tag.position.set(0, 1.7, 0);
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.7, 18), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.1 }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.012;
    g.add(shadow);
    g.position.set(pd.x, 0, pd.z);
    return { group: g, tag, def: pd, x: pd.x, z: pd.z, dir: 0, target: [pd.x, pd.z], nextMove: performance.now() + 2000, legF, legB, tail };
  }

  // ---------- personajes colocados ----------
  const chars: Char[] = [];
  const savedPos = (state.placements[`${def.id}3d`] ?? []) as Array<{ id: string; x?: number; y?: number }>;
  for (let i = 0; i < Math.min(3, state.avatars.length); i++) {
    const av = state.avatars[i];
    const c = buildAvatar(av);
    const sv = savedPos.find((p) => p.id === av.id);
    c.x = sv?.x ?? def.spawns[i % def.spawns.length][0];
    c.z = sv?.y ?? def.spawns[i % def.spawns.length][1];
    c.floor = sv?.f ?? 0;
    c.group.position.set(c.x, floorY(c.floor), c.z);
    c.group.userData = { charIndex: i };
    scene.add(c.group);
    chars.push(c);
  }
  let selected = 0;

  function persistPositions() {
    state.placements[`${def.id}3d`] = chars.map((c) => ({ id: c.avatarId, x: c.x, y: c.z, f: c.floor }));
    saveState(state);
  }

  const pets: Pet[] = def.pets.map((pd) => {
    const p = buildPet(pd);
    scene.add(p.group);
    return p;
  });

  // ---------- PNJs (enfermeras, doctores…) ----------
  const stationRings = new THREE.Group();
  const npcs: { c: Char; def: NonNullable<Loc3['npcs']>[number]; tx: number; tz: number; next: number }[] = [];
  for (const nd of def.npcs ?? []) {
    const c = buildAvatar({ id: 'npc-' + nd.name, name: nd.name, parts: nd.parts });
    c.x = nd.x;
    c.z = nd.z;
    c.dir = Math.PI;
    c.group.position.set(c.x, 0, c.z);
    c.group.rotation.y = Math.PI;
    c.group.userData = { npcName: nd.name };
    scene.add(c.group);
    npcs.push({ c, def: nd, tx: nd.x, tz: nd.z, next: performance.now() + 1500 + Math.random() * 2500 });
  }

  // ---------- vehículos (ambulancia) ----------
  const vehicles = def.vehicles ?? [];
  for (const vf of vehicles) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.07, 10, 40), new THREE.MeshBasicMaterial({ color: '#d8505f', transparent: true, opacity: 0.9 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(vf.x, 0.03, vf.z);
    ring.userData = { vehicle: vf.id };
    const hit = new THREE.Mesh(new THREE.CircleGeometry(1.3, 20), new THREE.MeshBasicMaterial({ visible: false }));
    hit.rotation.x = -Math.PI / 2;
    hit.position.set(vf.x, 0.02, vf.z);
    hit.userData = { vehicle: vf.id };
    const label = makeTextSprite(vf.label, 34);
    label.position.set(vf.x, 3.1, vf.z);
    label.userData = { vehicle: vf.id };
    stationRings.add(ring, hit, label);
  }

  function boardVehicle(c: Char, vf: (typeof vehicles)[number]) {
    const meshes = tagMap[vf.tag] ?? [];
    const bases = meshes.map((m) => ({ x: m.position.x, z: m.position.z }));
    floatText(c, '🚑 ¡Subo a la ambulancia!');
    setTimeout(() => {
      c.group.visible = false;
      const dur = 4200;
      const t0 = performance.now();
      const run = () => {
        const p = Math.min(1, (performance.now() - t0) / dur);
        meshes.forEach((m, i) => {
          m.position.x = bases[i].x + vf.dx * p;
          m.position.z = bases[i].z + vf.dz * p;
        });
        if (p < 1) requestAnimationFrame(run);
        else {
          c.group.visible = true;
          c.x = Math.max(-HX, Math.min(HX, vf.x + vf.dx + 3.6));
          c.z = Math.max(HZ1, Math.min(HZ2, vf.z + vf.dz - 1.2));
          c.dir = 0;
          c.group.position.set(c.x, 0, c.z);
          floatText(c, vf.msgs[Math.floor(Math.random() * vf.msgs.length)]);
          heartsFx(c, 4);
          addHearts(3);
          persistPositions();
        }
      };
      const honk = () => { beep(880, 0.12, 'square', 0.03); setTimeout(() => beep(620, 0.15, 'square', 0.03), 170); };
      honk();
      setTimeout(honk, 900);
      setTimeout(honk, 1800);
      requestAnimationFrame(run);
    }, 700);
  }

  // ---------- estaciones ----------

  for (const st of def.stations) {
    const fy = floorY(st.floor ?? 0);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.06, 10, 40), new THREE.MeshBasicMaterial({ color: '#e8963a', transparent: true, opacity: 0.85 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(st.x, fy + 0.03, st.z);
    ring.userData = { station: st.id };
    // disco invisible grande: zona cómoda de toque para móvil y dedo tembloroso
    const hit = new THREE.Mesh(new THREE.CircleGeometry(1.15, 20), new THREE.MeshBasicMaterial({ visible: false }));
    hit.rotation.x = -Math.PI / 2;
    hit.position.set(st.x, fy + 0.02, st.z);
    hit.userData = { station: st.id };
    const label = makeTextSprite(st.label, 34);
    label.position.set(st.x, fy + 2.5, st.z);
    label.userData = { station: st.id };
    stationRings.add(ring, hit, label);
  }
  // marcas de escaleras mecanicas / ascensores (una marca por lift, en su planta)
  for (const lf of def.lifts ?? []) {
    const fy = lf.yFrom;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.07, 10, 40), new THREE.MeshBasicMaterial({ color: '#5a8bd8', transparent: true, opacity: 0.9 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(lf.base[0], fy + 0.04, lf.base[1]);
    ring.userData = { lift: lf.id };
    const hit = new THREE.Mesh(new THREE.CircleGeometry(1.3, 20), new THREE.MeshBasicMaterial({ visible: false }));
    hit.rotation.x = -Math.PI / 2;
    hit.position.set(lf.base[0], fy + 0.03, lf.base[1]);
    hit.userData = { lift: lf.id };
    const label = makeTextSprite(lf.label, 34);
    label.position.set(lf.base[0], fy + 2.7, lf.base[1]);
    label.userData = { lift: lf.id };
    stationRings.add(ring, hit, label);
  }
  // marcas de puertas de la ciudad (entrar a edificios)
  for (const ex of def.exits ?? []) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.09, 10, 40), new THREE.MeshBasicMaterial({ color: '#34c77b', transparent: true, opacity: 0.9 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(ex.x, 0.04, ex.z);
    ring.userData = { exit: ex.to };
    const hit = new THREE.Mesh(new THREE.CircleGeometry(1.6, 20), new THREE.MeshBasicMaterial({ visible: false }));
    hit.rotation.x = -Math.PI / 2;
    hit.position.set(ex.x, 0.03, ex.z);
    hit.userData = { exit: ex.to };
    const label = makeTextSprite(ex.label, 36);
    label.position.set(ex.x, 3.4, ex.z);
    label.userData = { exit: ex.to };
    stationRings.add(ring, hit, label);
  }
  scene.add(stationRings);

  // ---------- decoración (modo sala estilo ZEPETO) ----------
  const decorGroup = new THREE.Group();
  scene.add(decorGroup);
  let decorList = (state.decor[def.id] ?? []) as Array<{ uid: string; item: string; x: number; z: number }>;
  let decorMode = false;
  let decorItem = 'alfombra';

  const decorBar = document.createElement('div');
  decorBar.className = 'emote-bar';
  const decorToggle = document.createElement('button');
  decorToggle.className = 'emote-btn';
  decorToggle.innerHTML = '<span>🛋️</span><small>Decorar</small>';
  decorBar.appendChild(decorToggle);

  const secWrap = document.createElement('div');
  secWrap.className = 'emote-bar';
  secWrap.style.display = 'none';
  decorBar.insertAdjacentElement('afterend', secWrap);
  const itemWrap = document.createElement('div');
  itemWrap.className = 'emote-bar';
  itemWrap.style.display = 'none';
  secWrap.insertAdjacentElement('afterend', itemWrap);

  let activeSection: DecorSection = 'muebles';
  function renderSecTabs() {
    secWrap.innerHTML = '';
    for (const sc of SECTION_LABELS) {
      const t = document.createElement('button');
      t.className = 'emote-btn' + (sc.id === activeSection ? ' sel' : '');
      t.innerHTML = `<small>${sc.label}</small>`;
      t.addEventListener('click', () => {
        activeSection = sc.id;
        renderSecTabs();
        renderItemBtns();
      });
      secWrap.appendChild(t);
    }
  }
  function renderItemBtns() {
    itemWrap.innerHTML = '';
    for (const it of DECOR_ITEMS) {
      if (it.section !== activeSection) continue;
      const b = document.createElement('button');
      b.className = 'emote-btn' + (decorItem === it.id ? ' sel' : '');
      b.innerHTML = `<span>${it.emoji}</span><small>${it.name}</small>`;
      b.addEventListener('click', () => {
        decorItem = it.id;
        renderItemBtns();
      });
      itemWrap.appendChild(b);
    }
  }
  renderSecTabs();
  renderItemBtns();
  mount.insertAdjacentElement('afterend', decorBar);
  decorBar.insertAdjacentElement('beforebegin', itemWrap);
  itemWrap.insertAdjacentElement('beforebegin', secWrap);

  function setDecorMode(on: boolean) {
    decorMode = on;
    decorToggle.classList.toggle('sel', on);
    secWrap.style.display = on ? 'flex' : 'none';
    itemWrap.style.display = on ? 'flex' : 'none';
    if (on) toast2('Modo decoración: toca el suelo para colocar, toca un mueble para quitarlo');
  }
  decorToggle.addEventListener('click', () => setDecorMode(!decorMode));

  function toast2(msg: string) {
    document.querySelector('.toast')?.remove();
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  function buildPropMesh(p: Prop): THREE.Mesh | THREE.Sprite | null {
    // mini clon del constructor de props para objetos sueltos
    let mesh: THREE.Mesh | THREE.Sprite;
    if (p.kind === 'text') mesh = makeTextSprite(p.text ?? '', p.args[0] ?? 40, p.color);
    else if (p.kind === 'plane') mesh = new THREE.Mesh(new THREE.PlaneGeometry(p.args[0], p.args[1]), new THREE.MeshBasicMaterial({ color: p.color, transparent: true, opacity: 0.6, side: THREE.DoubleSide }));
    else if (p.kind === 'box') mesh = new THREE.Mesh(new THREE.BoxGeometry(p.args[0], p.args[1], p.args[2]), mat(p.color, 0.9, !!p.twoSided));
    else if (p.kind === 'cyl') mesh = new THREE.Mesh(new THREE.CylinderGeometry(p.args[0], p.args[1], p.args[2], 24), mat(p.color));
    else if (p.kind === 'cone') mesh = new THREE.Mesh(new THREE.ConeGeometry(p.args[0], p.args[1], 14), mat(p.color));
    else if (p.kind === 'sphere') mesh = new THREE.Mesh(new THREE.SphereGeometry(p.args[0], 18, 14), mat(p.color));
    else if (p.kind === 'torus') mesh = new THREE.Mesh(new THREE.TorusGeometry(p.args[0], p.args[1], 12, 28), mat(p.color));
    else return null;
    mesh.position.set(...p.pos);
    if (p.rot) mesh.rotation.set(...p.rot);
    return mesh;
  }

  function renderDecorations() {
    decorGroup.clear();
    for (const d of decorList) {
      const item = decorById(d.item);
      if (!item) continue;
      const g = new THREE.Group();
      g.position.set(d.x, 0, d.z);
      for (const p of item.props) {
        const m = buildPropMesh({ ...p, pos: [p.pos[0], p.pos[1], p.pos[2]] });
        if (!m) continue;
        m.userData = { decorUid: d.uid };
        g.add(m);
      }
      decorGroup.add(g);
    }
  }

  function saveDecor() {
    state.decor[def.id] = decorList;
    saveState(state);
  }

  function handleDecorHit(e: PointerEvent): boolean {
    const r = pick(e);
    // ¿tocamos un mueble puesto? -> quitarlo
    const hitObj = r.intersectObjects(decorGroup.children, true)[0];
    if (hitObj) {
      let obj: THREE.Object3D | null = hitObj.object;
      while (obj && !obj.userData.decorUid) obj = obj.parent;
      const uid = obj?.userData.decorUid as string | undefined;
      if (uid) {
        decorList = decorList.filter((d) => d.uid !== uid);
        saveDecor();
        renderDecorations();
        toast2('🗑️ Mueble guardado');
        return true;
      }
    }
    // si no, colocar en el suelo
    const hit = new THREE.Vector3();
    if (r.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit)) {
      const x = Math.max(-HX, Math.min(HX, hit.x));
      const z = Math.max(HZ1, Math.min(HZ2, hit.z));
      decorList.push({ uid: Math.random().toString(36).slice(2, 9), item: decorItem, x, z });
      saveDecor();
      renderDecorations();
      state.hearts += 1;
      saveState(state);
      refreshHearts(state.hearts);
      beep(560, 0.08);
      return true;
    }
    return false;
  }

  // ---------- audio ----------
  let actx: AudioContext | null = null;
  function beep(f = 520, d = 0.07, type: OscillatorType = 'sine', v = 0.045) {
    try {
      actx = actx ?? new AudioContext();
      const o = actx.createOscillator(); const g2 = actx.createGain();
      o.type = type; o.frequency.value = f;
      g2.gain.setValueAtTime(v, actx.currentTime);
      g2.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + d);
      o.connect(g2); g2.connect(actx.destination);
      o.start(); o.stop(actx.currentTime + d);
    } catch { /* sin audio */ }
  }

  // ---------- musica ambiental generada (caja de musica) ----------
  let musicOn = state.music !== false;
  let musicTimer: number | null = null;
  const SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
  let noteIdx = 3;

  function note(freq: number, type: OscillatorType, vol: number, dur: number, delay = 0) {
    try {
      actx = actx ?? new AudioContext();
      const t0 = actx.currentTime + delay;
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g);
      g.connect(actx.destination);
      o.start(t0);
      o.stop(t0 + dur + 0.1);
    } catch { /* sin audio */ }
  }

  function musicTick() {
    if (!musicOn) { musicTimer = null; return; }
    if (Math.random() < 0.78) {
      noteIdx = Math.max(0, Math.min(SCALE.length - 1, noteIdx + (Math.floor(Math.random() * 5) - 2)));
      note(SCALE[noteIdx], 'sine', 0.018, 1.4);
      if (Math.random() < 0.3) note(SCALE[noteIdx] * 2, 'sine', 0.008, 1.0, 0.35);
    }
    if (Math.random() < 0.2) note(SCALE[0] / 2, 'triangle', 0.014, 2.2);
    musicTimer = window.setTimeout(musicTick, 680 + Math.random() * 900);
  }

  const musicBtn = document.createElement('button');
  musicBtn.className = 'emote-btn';
  musicBtn.innerHTML = `<span>${musicOn ? '🎵' : '🔇'}</span><small>Música</small>`;
  musicBtn.addEventListener('click', () => {
    musicOn = !musicOn;
    state.music = musicOn;
    saveState(state);
    musicBtn.innerHTML = `<span>${musicOn ? '🎵' : '🔇'}</span><small>Música</small>`;
    if (musicOn && musicTimer == null) musicTick();
    if (!musicOn && musicTimer != null) { clearTimeout(musicTimer); musicTimer = null; }
  });
  decorBar.appendChild(musicBtn);

  const viewBtn = document.createElement('button');
  viewBtn.className = 'emote-btn';
  viewBtn.innerHTML = '<span>🎥</span><small>Vista</small>';
  viewBtn.addEventListener('click', nextView);
  decorBar.appendChild(viewBtn);

  // arranca con el primer gesto del usuario (politica de autoplay)
  renderer.domElement.addEventListener('pointerdown', () => {
    if (musicOn && musicTimer == null) musicTick();
  }, { once: true });
  window.addEventListener('pagehide', () => {
    if (musicTimer != null) { clearTimeout(musicTimer); musicTimer = null; }
  });

  // ---------- efectos ----------
  function floatText(at: { x: number; z: number }, text: string, color = '#3b3552') {
    const sp = makeTextSprite(text, 30, color);
    sp.position.set(at.x, 3.6, at.z);
    scene.add(sp);
    const t0 = performance.now();
    const anim = () => {
      const p = (performance.now() - t0) / 1900;
      if (p >= 1) { scene.remove(sp); return; }
      sp.position.y = 3.6 + p * 1.4;
      (sp.material as THREE.SpriteMaterial).opacity = p < 0.12 ? p / 0.12 : 1 - Math.max(0, (p - 0.7) / 0.3);
      requestAnimationFrame(anim);
    };
    anim();
  }

  function heartsFx(at: { x: number; z: number }, n = 4) {
    const sprites: THREE.Sprite[] = [];
    for (let i = 0; i < n; i++) {
      const sp = makeTextSprite(['💗', '💖', '✨'][i % 3], 30);
      sp.position.set(at.x + (Math.random() - 0.5) * 1.2, 2 + Math.random(), at.z + (Math.random() - 0.5) * 0.6);
      scene.add(sp);
      sprites.push(sp);
    }
    const t0 = performance.now();
    const anim = () => {
      const p = (performance.now() - t0) / 1100;
      if (p >= 1) { sprites.forEach((s) => scene.remove(s)); return; }
      sprites.forEach((s, i) => { s.position.y += 0.03 + i * 0.004; });
      requestAnimationFrame(anim);
    };
    anim();
  }

  function addHearts(n = 1) {
    state.hearts += n;
    state.interactions += 1;
    saveState(state);
    refreshHearts(state.hearts);
  }

  const cheered = new Set<string>();

  // ---------- emotes estilo ZEPETO ----------
  const EMOTES = [
    { id: 'wave', emoji: '👋', label: 'Saludar', dur: 2200 },
    { id: 'kiss', emoji: '😘', label: 'Beso', dur: 2000 },
    { id: 'heart', emoji: '🫶', label: 'Corazón', dur: 2400 },
    { id: 'laugh', emoji: '😂', label: 'Risa', dur: 1800 },
    { id: 'dance', emoji: '🕺', label: 'Bailar', dur: 3000 },
    { id: 'sit', emoji: '🪑', label: 'Sentarse', dur: 3000 },
  ];

  const emoteBar = document.createElement('div');
  emoteBar.className = 'emote-bar';
  emoteBar.style.display = 'none';
  mount.insertAdjacentElement('afterend', emoteBar);
  for (const em of EMOTES) {
    const b = document.createElement('button');
    b.className = 'emote-btn';
    b.innerHTML = `<span>${em.emoji}</span><small>${em.label}</small>`;
    b.addEventListener('click', () => startEmote(em.id, em.dur));
    emoteBar.appendChild(b);
  }

  function startEmote(id: string, dur: number) {    const c = chars[selected];
    if (!c || c.action || c.walkTo) return;
    c.action = { type: id, until: performance.now() + dur, dur };
    const emoji = EMOTES.find((e) => e.id === id)?.emoji ?? '✨';
    floatText(c, emoji);
    if (id === 'kiss') setTimeout(() => floatText({ x: c.x + 1, z: c.z }, '💋'), 900);
    if (id === 'heart') setTimeout(() => heartsFx(c, 2), 700);
    if (id === 'laugh') setTimeout(() => heartsFx(c, 1), 500);
    beep(700, 0.07);
    addHearts();
  }
  function checkCelebration(c: Char) {
    const n = getNeeds(state, c.avatarId);
    if (n.hunger >= 75 && n.energy >= 75 && n.happy >= 75 && !cheered.has(c.avatarId)) {
      cheered.add(c.avatarId);
      floatText(c, '🤗 ¡FENOMENAL!', '#177a4c');
      heartsFx(c, 6);
      addHearts(5);
      beep(784, 0.12); setTimeout(() => beep(988, 0.14), 130);
    }
  }

  // ---------- minijuego: cazar estrellas (con record) ----------
  function starGame(c: Char) {
    if (mount.querySelector('.stargame')) return;
    const ov = document.createElement('div');
    ov.className = 'stargame';
    const hudEl = document.createElement('div');
    hudEl.className = 'stargame-hud';
    ov.appendChild(hudEl);
    mount.appendChild(ov);
    let score = 0;
    let time = 15;
    const updateHud = () => { hudEl.textContent = `⭐ ${score} · ⏱️ ${time}s`; };
    updateHud();
    const spawn = () => {
      const st = document.createElement('button');
      st.className = 'starbtn';
      st.textContent = ['⭐', '🌟', '✨'][Math.floor(Math.random() * 3)];
      st.style.left = `${5 + Math.random() * 86}%`;
      st.style.top = `${8 + Math.random() * 64}%`;
      st.addEventListener('click', () => {
        score += 1;
        st.remove();
        beep(700 + score * 45, 0.06);
        updateHud();
      });
      ov.appendChild(st);
      setTimeout(() => st.remove(), 1700);
    };
    spawn();
    const sp = window.setInterval(spawn, 800);
    const tk = window.setInterval(() => {
      time -= 1;
      updateHud();
      if (time > 0) return;
      clearInterval(sp);
      clearInterval(tk);
      ov.remove();
      floatText(c, `🔭 ¡${score} estrellas!`);
      addHearts(score);
      const best = state.record ?? 0;
      if (score > best) {
        state.record = score;
        saveState(state);
        floatText(c, '🏆 ¡¡NUEVO RÉCORD!!');
        heartsFx(c, 6);
        beep(784, 0.12);
        setTimeout(() => beep(988, 0.14), 130);
        setTimeout(() => beep(1175, 0.18), 270);
      } else {
        floatText(c, `🏅 Tu récord: ${best}`);
      }
    }, 1000);
  }

  function doAction(c: Char, st: StationDef, bedPos?: { x: number; z: number; y?: number }) {
    if (st.id === 'stars') { starGame(c); return; }
    const dur = st.anim === 'sleep' ? 3400 : 2200;
    c.action = { type: st.anim, until: performance.now() + dur, dur };
    if (st.anim === 'sleep') {
      const src = bedPos ?? def.bedSpot;
      c.action!.bed = src
        ? { x: src.x, z: src.z, y: (src.y ?? 0.85) }
        : { x: c.x, z: c.z - 0.6, y: 0.3 };
      c.action!.back = { x: st.x, z: st.z };
      floatText({ x: c.action!.bed.x, z: c.action!.bed.z }, '😴💤');
    }
    beep(600, 0.09);
    setTimeout(() => {
      const n = getNeeds(state, c.avatarId);
      n[st.need] = clamp(n[st.need] + st.boost);
      n.happy = clamp(n.happy + 4);
      saveState(state);
      renderHud();
      addHearts(2);
      floatText(c, st.msgs[Math.floor(Math.random() * st.msgs.length)]);
      heartsFx(c);
      checkCelebration(c);
    }, 1100);
  }

  // ---------- HUD ----------
  const NEEDS: Array<['hunger' | 'energy' | 'happy', string]> = [['hunger', '🍖'], ['energy', '⚡'], ['happy', '😊']];
  function renderHud() {
    const c = chars[selected];
    emoteBar.style.display = chars.length ? 'flex' : 'none';
    if (!c) { hud.innerHTML = ''; return; }
    const n = getNeeds(state, c.avatarId);
    saveState(state);
    hud.innerHTML = `<strong>${c.name}</strong>` + NEEDS.map(([k, e]) => {
      const v = n[k];
      const tone = v > 60 ? 'good' : v > 30 ? 'ok' : 'bad';
      return `<div class="need-row"><span class="need-emoji">${e}</span><span class="bar"><span class="fill ${tone}" style="width:${v}%"></span></span></div>`;
    }).join('');
  }

  // ---------- entrada ----------
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

  function pick(e: PointerEvent) {
    const rect = renderer.domElement.getBoundingClientRect();
    ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray;
  }

  const HX = def.ground.w / 2 - 1.4;
  const HZ1 = -def.ground.d / 2 + 2.4;
  const HZ2 = def.ground.d / 2 - 1;

  function handleTap(e: PointerEvent) {
    if (decorMode) { handleDecorHit(e); return; }
    const r = pick(e);
    const hitAny = r.intersectObjects(stationRings.children, false)[0];
    if (hitAny && hitAny.object.userData.exit) {
      const ex = (def.exits ?? []).find((x) => x.to === hitAny.object.userData.exit);
      const c = chars[selected];
      if (ex && c && !c.action) {
        c.walkTo = undefined;
        c.action = undefined;
        c.walkTo = {
          x: ex.x,
          z: ex.z + 0.4,
          after: () => {
            floatText(c, '🚪 ¡Entras!');
            setTimeout(() => { window.location.href = `/mundo-3d/${ex.to}`; }, 650);
          },
        };
        beep(520, 0.07);
      }
      return;
    }
    if (hitAny && hitAny.object.userData.vehicle) {
      const vf = vehicles.find((x) => x.id === hitAny.object.userData.vehicle);
      const c = chars[selected];
      if (vf && c && !c.action && !c.walkTo) {
        c.walkTo = { x: vf.x, z: vf.z, after: () => boardVehicle(c, vf) };
        beep(500, 0.05, 'triangle', 0.03);
      }
      return;
    }
    if (hitAny && hitAny.object.userData.lift) {
      const lf = (def.lifts ?? []).find((x) => x.id === hitAny.object.userData.lift);
      const c = chars[selected];
      if (lf && c && !c.action && !c.walkTo) {
        if (c.floor !== lf.from) { floatText(c, '🚧 Esa escalera está en otra planta'); return; }
        c.walkTo = { x: lf.base[0], z: lf.base[1], after: () => startRide(c, lf) };
        beep(500, 0.05, 'triangle', 0.03);
      }
      return;
    }
    const stHit = hitAny;
    if (stHit) {
      const st = def.stations.find((x) => x.id === stHit.object.userData.station);
      const c = chars[selected];
      if (st && c && !c.action && !c.walkTo) {
        if ((st.floor ?? 0) !== c.floor) { floatText(c, '🌀 Primero sube con la escalera'); return; }
        c.walkTo = { x: st.x, z: st.z, after: () => doAction(c, st) };
        beep(500, 0.05, 'triangle', 0.03);
      }
      return;
    }
    for (const pet of pets) {
      if (r.intersectObjects(pet.group.children, false)[0]) {
        const c = chars[selected];
        if (c) {
          const n = getNeeds(state, c.avatarId);
          n.happy = clamp(n.happy + 10);
          saveState(state);
          renderHud();
          floatText({ x: pet.x, z: pet.z }, `🐶 ¡${pet.def.name} te lame feliz!`);
          floatText(c, '🐾 ¡Qué mono!');
          heartsFx({ x: pet.x, z: pet.z }, 3);
          pet.nextMove = performance.now() + 6000; // se queda contigo un rato
          addHearts();
          checkCelebration(c);
        }
        beep(880, 0.06, 'square', 0.02);
        return;
      }
    }
    const npcHit = r.intersectObjects(npcs.map((n) => n.c.group), true)[0];
    if (npcHit) {
      let obj2: THREE.Object3D | null = npcHit.object;
      while (obj2 && obj2.userData.npcName === undefined) obj2 = obj2.parent;
      if (obj2) {
        const n = npcs.find((x) => x.c.group === obj2);
        if (n) {
          floatText(n.c, n.def.msgs[Math.floor(Math.random() * n.def.msgs.length)]);
          heartsFx(n.c, 2);
          beep(620, 0.08);
          const pc = chars[selected];
          if (pc) {
            const nd = getNeeds(state, pc.avatarId);
            nd.happy = clamp(nd.happy + 6);
            saveState(state);
            renderHud();
          }
          addHearts();
        }
        return;
      }
    }
    // tocar un mueble colocado por ti -> usar su funcion (cama, nevera, disco...)
    const furnHit = r.intersectObjects(decorGroup.children, true)[0];
    if (furnHit) {
      let obj4: THREE.Object3D | null = furnHit.object;
      while (obj4 && !obj4.userData.decorUid) obj4 = obj4.parent;
      const uid4 = obj4?.userData.decorUid as string | undefined;
      const d = decorList.find((x) => x.uid === uid4);
      const fn = d ? ITEM_FUNC[d.item] : undefined;
      const c = chars[selected];
      if (d && fn && c && !c.action && !c.walkTo) {
        const st: StationDef = { id: d.item, label: d.item, x: d.x, z: d.z, need: fn.need, boost: fn.boost, anim: fn.anim, msgs: fn.msgs };
        c.walkTo = {
          x: d.x + 1.0,
          z: d.z + 1.0,
          after: () => { doAction(c, st, { x: d.x, z: d.z }); addHearts(); },
        };
        beep(540, 0.07);
        return;
      }
    }
    const charHit = r.intersectObjects(chars.map((c) => c.group), true)[0];
    if (charHit) {
      let obj: THREE.Object3D | null = charHit.object;
      while (obj && obj.userData.charIndex === undefined) obj = obj.parent;
      if (obj) {
        selected = obj.userData.charIndex;
        renderHud();
        const c = chars[selected];
        heartsFx(c, 2);
        floatText(c, ['💕', '🎶 La la la~', '🫧 ¡Hola!'][Math.floor(Math.random() * 3)]);
        beep(660, 0.09);
        return;
      }
    }
    // toque en el suelo (o en una planta alta): resolver planta destino
    const c = chars[selected];
    if (!c || c.action) return;
    let targetF = 0;
    let hit: THREE.Vector3 | null = null;
    for (let f = FLOORS.length - 1; f >= 1; f--) {
      const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -FLOORS[f].y);
      const hv = new THREE.Vector3();
      if (r.ray.intersectPlane(pl, hv)) {
        const fb = FLOORS[f];
        if (hv.x > fb.minX && hv.x < fb.maxX && hv.z > fb.minZ && hv.z < fb.maxZ) { targetF = f; hit = hv; break; }
      }
    }
    if (!hit) {
      hit = new THREE.Vector3();
      if (!r.ray.intersectPlane(floorPlane, hit)) return;
    }
    if (targetF !== c.floor) {
      const lf = (def.lifts ?? []).find((x) => x.from === c.floor && x.to === targetF);
      if (!lf) { floatText(c, '🚧 No hay escalera a esa planta'); return; }
      c.walkTo = { x: lf.base[0], z: lf.base[1], after: () => startRide(c, lf) };
      beep(500, 0.05, 'triangle', 0.03);
      return;
    }
    const fb0 = FLOORS[targetF] ?? { minX: -HX, maxX: HX, minZ: HZ1, maxZ: HZ2 };
    c.walkTo = { x: Math.max(fb0.minX, Math.min(fb0.maxX, hit.x)), z: Math.max(fb0.minZ, Math.min(fb0.maxZ, hit.z)) };
    beep(500, 0.05, 'triangle', 0.03);
  }

  function startRide(c: Char, lf: NonNullable<Loc3['lifts']>[number]) {
    c.action = {
      type: 'ride', dur: 4600, until: performance.now() + 4600,
      ride: { base: lf.base, dest: lf.dest, yFrom: lf.yFrom, yTo: lf.yTo, to: lf.to, waved: false },
    };
    beep(500, 0.08);
  }

  // ---------- orquestacion de puntero: arrastrar = girar camara, tocar = accion ----------
  const cvEl = renderer.domElement;
  let pDown: { x: number; y: number; moved: boolean; t: number } | null = null;
  const pts = new Map<number, { x: number; y: number }>();
  let pinch = 0;

  cvEl.addEventListener('pointerdown', (e) => {
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 1) pDown = { x: e.clientX, y: e.clientY, moved: false, t: performance.now() };
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); }
    try { cvEl.setPointerCapture(e.pointerId); } catch { /* ok */ }
  });
  cvEl.addEventListener('pointermove', (e) => {
    const prev = pts.get(e.pointerId);
    if (!prev) return;
    const cur = { x: e.clientX, y: e.clientY };
    if (pts.size >= 2) {
      pts.set(e.pointerId, cur);
      const [a, b] = [...pts.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch > 0 && d > 0) { camDist = Math.max(9, Math.min(170, camDist * (pinch / d))); applyCam(); }
      pinch = d;
      if (pDown) pDown.moved = true;
      return;
    }
    if (pDown) {
      const dx = cur.x - prev.x;
      const dy = cur.y - prev.y;
      if (pDown.moved || Math.hypot(cur.x - pDown.x, cur.y - pDown.y) > 9) {
        pDown.moved = true;
        camYaw -= dx * 0.0052;
        camPitch = Math.max(0.12, Math.min(1.3, camPitch + dy * 0.004));
        yawTween = null;
        applyCam();
      }
    }
    pts.set(e.pointerId, cur);
  });
  const endPtr = (e: PointerEvent) => {
    const wasTap = pDown && !pDown.moved && performance.now() - pDown.t < 700;
    pts.delete(e.pointerId);
    if (pts.size < 2) pinch = 0;
    if (wasTap) handleTap(e);
    pDown = null;
  };
  cvEl.addEventListener('pointerup', endPtr);
  cvEl.addEventListener('pointercancel', endPtr);
  cvEl.addEventListener('wheel', (e) => {
    e.preventDefault();
    camDist = Math.max(9, Math.min(170, camDist * Math.pow(1.0016, e.deltaY)));
    applyCam();
  }, { passive: false });

  // ---------- agua y puertas ----------
  function applyWater(c: Char, t: number) {
    if (c.floor > 0) return;
    const wz = def.water?.z;
    if (wz == null) return;
    const nowSwim = c.z < wz;
    if (nowSwim && !c.swimming) {
      c.swimming = true;
      floatText(c, '💦 ¡Al agua!');
      beep(300, 0.12, 'triangle', 0.035);
    } else if (!nowSwim && c.swimming) {
      c.swimming = false;
      c.group.rotation.x = 0;
      floatText(c, '🌊 ¡Fuera del agua!');
      beep(520, 0.1, 'triangle', 0.035);
    }
    if (c.swimming) {
      const depth = Math.min(1, (wz - c.z) / 2.4);
      c.group.position.y = -0.95 * depth + Math.sin(t / 240 + c.x) * 0.07;
      c.group.rotation.x = -0.45 * depth;
      c.armL.rotation.x = Math.sin(t / 170) * 1.7 - 0.6;
      c.armR.rotation.x = -Math.sin(t / 170) * 1.7 - 0.6;
      c.legL.rotation.x = 0.25;
      c.legR.rotation.x = -0.25;
    }
  }

  function enterDoor(c: Char, door: { x: number; z: number; r: number; label: string }) {
    if (c.inDoor) return;
    c.inDoor = true;
    c.group.visible = false;
    floatText({ x: door.x, z: door.z }, '🏠 ¡Dentro de la ' + door.label + '!');
    beep(440, 0.09);
    setTimeout(() => {
      c.group.visible = true;
      c.inDoor = false;
      c.z = door.z + door.r + 0.9;
      c.dir = 0;
      c.group.rotation.set(0, 0, 0);
      c.group.position.set(c.x, 0, c.z);
      floatText(c, '👋 ¡Ya salí!');
      persistPositions();
    }, 2600);
  }

  // tecla M: sentarse en el sitio (pasto, arena… donde esté)
  document.addEventListener('keydown', (ev) => {
    if ((ev.key === 'm' || ev.key === 'M') && chars.length) {
      startEmote('sit', 6000);
    }
    // tecla S: levantarse (termina el sentado/bailado en curso)
    if ((ev.key === 's' || ev.key === 'S') && chars.length) {
      const c = chars[selected];
      if (c && c.action && (c.action.type === 'sit' || c.action.type === 'sleep')) {
        c.action = undefined;
        c.group.position.y = floorY(c.floor);
        c.group.rotation.x = 0;
        c.legL.rotation.x = 0; c.legR.rotation.x = 0;
        floatText(c, '🙌 ¡Me levanto!');
        beep(520, 0.07);
      }
    }
  });

  // ---------- ciclo dia/noche (solo si el lugar lo activa) ----------
  let nightFx: ((t: number, dt: number) => void) | null = null;
  if (def.night) {
    const skyDay = new THREE.Color(def.sky);
    const skyNight = new THREE.Color('#20264a');
    const skyTmp = new THREE.Color();
    const GOLD = new THREE.Color('#ffd76b');

    const moonMat = new THREE.MeshBasicMaterial({ color: '#f4f0c0', transparent: true, opacity: 0 });
    const moon = new THREE.Mesh(new THREE.SphereGeometry(2.8, 20, 16), moonMat);
    moon.position.set(-46, 46, -74);
    scene.add(moon);
    const starMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0 });
    for (let k = 0; k < 60; k++) {
      const st = new THREE.Mesh(new THREE.SphereGeometry(0.3 + Math.random() * 0.25, 6, 6), starMat);
      const a = Math.random() * Math.PI * 2;
      const r = 55 + Math.random() * 45;
      st.position.set(Math.cos(a) * r, 28 + Math.random() * 42, -30 + Math.sin(a) * r * 0.6);
      scene.add(st);
    }

    const glowMeshes = [...(tagMap['windows'] ?? []), ...(tagMap['lamps'] ?? [])];
    for (const m of glowMeshes) {
      const mm = m.material as THREE.MeshBasicMaterial;
      m.userData.c0 = mm.color.clone();
    }

    let dayN = 0;
    let manual: number | null = null;
    const TC = 240;
    const t0 = performance.now();

    nightFx = (t: number, dt: number) => {
      const phase = (((t - t0) / 1000) % TC) / TC;
      const auto = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
      const target = manual ?? auto;
      dayN += (target - dayN) * Math.min(1, dt * 1.4);
      skyTmp.copy(skyDay).lerp(skyNight, dayN);
      scene.background = skyTmp.clone();
      if (scene.fog) (scene.fog as THREE.Fog).color.copy(skyTmp);
      sun.intensity = 0.95 - 0.8 * dayN;
      hemi.intensity = 1.32 - 0.95 * dayN;
      amb.intensity = 0.32 - 0.16 * dayN;
      moonMat.opacity = dayN;
      starMat.opacity = dayN * 0.9;
      for (const m of glowMeshes) {
        const mm = m.material as THREE.MeshBasicMaterial;
        mm.color.copy(m.userData.c0 as THREE.Color).lerp(GOLD, dayN * 0.92);
      }
    };

    const nightBtn = document.createElement('button');
    nightBtn.className = 'emote-btn';
    nightBtn.innerHTML = '<span>🌙</span><small>Día/Noche</small>';
    nightBtn.addEventListener('click', () => {
      manual = (manual ?? 0) > 0.5 ? 0 : 1;
      nightBtn.innerHTML = `<span>${manual ? '☀️' : '🌙'}</span><small>Día/Noche</small>`;
      beep(420, 0.08, 'triangle', 0.03);
    });
    decorBar.appendChild(nightBtn);
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 't' || ev.key === 'T') {
        manual = (manual ?? 0) > 0.5 ? 0 : 1;
        nightBtn.innerHTML = `<span>${manual ? '☀️' : '🌙'}</span><small>Día/Noche</small>`;
      }
    });
  }

  // ---------- bucle ----------
  const clock = new THREE.Clock();
  let blinkNext = 2500;
  const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, clock.getDelta());
    const t = performance.now();

    // tween de camara (tecla V: giro suave de 90°)
    if (yawTween) {
      const p = Math.min(1, (t - yawTween.t0) / yawTween.dur);
      const u = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      camYaw = yawTween.from + (yawTween.to - yawTween.from) * u;
      applyCam();
      if (p >= 1) yawTween = null;
    }

    if (nightFx) nightFx(t, dt);

    stationRings.children.forEach((o, i) => {
      if ((o as THREE.Mesh).geometry instanceof THREE.TorusGeometry) {
        const s = 1 + Math.sin(t / 320 + i) * 0.12;
        o.scale.set(s, s, 1);
      }
    });

    // PNJs paseando
    for (const n of npcs) {
      if (t > n.next) {
        const w = n.def.wander[Math.floor(Math.random() * n.def.wander.length)];
        n.tx = w[0] + (Math.random() - 0.5) * 1.6;
        n.tz = w[1] + (Math.random() - 0.5) * 1.4;
        n.next = t + 5000 + Math.random() * 6000;
      }
      const ndx = n.tx - n.c.x;
      const ndz = n.tz - n.c.z;
      const ndist = Math.hypot(ndx, ndz);
      if (ndist > 0.12) {
        n.c.x += (ndx / ndist) * 1.5 * dt;
        n.c.z += (ndz / ndist) * 1.5 * dt;
        n.c.dir = Math.atan2(ndx, ndz);
        const nstep = Math.sin(t / 100);
        n.c.legL.rotation.x = nstep * 0.5;
        n.c.legR.rotation.x = -nstep * 0.5;
        n.c.armL.rotation.x = -nstep * 0.3;
        n.c.armR.rotation.x = nstep * 0.3;
      } else {
        n.c.legL.rotation.x = 0; n.c.legR.rotation.x = 0;
        n.c.armL.rotation.x = 0; n.c.armR.rotation.x = 0;
      }
      n.c.group.position.set(n.c.x, 0, n.c.z);
      n.c.group.rotation.y += (n.c.dir - n.c.group.rotation.y) * Math.min(1, dt * 8);
    }

    // mascotas paseando solas
    for (const pet of pets) {
      if (t > pet.nextMove) {
        const w = pet.def.wander[Math.floor(Math.random() * pet.def.wander.length)];
        pet.target = [w[0] + (Math.random() - 0.5) * 2, w[1] + (Math.random() - 0.5) * 1.5];
        pet.nextMove = t + 3500 + Math.random() * 4000;
      }
      const dx = pet.target[0] - pet.x;
      const dz = pet.target[1] - pet.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.15) {
        const sp = 1.3;
        pet.x += (dx / d) * sp * dt;
        pet.z += (dz / d) * sp * dt;
        pet.dir = Math.atan2(dx, dz);
        const step = Math.sin(t / 110);
        pet.legF.rotation.x = step * 0.6;
        pet.legB.rotation.x = -step * 0.6;
      }
      pet.group.position.set(pet.x, 0, pet.z);
      pet.group.rotation.y += (pet.dir - pet.group.rotation.y) * Math.min(1, dt * 8);
      pet.tail.rotation.z = 0.8 + Math.sin(t / 90) * 0.4;
    }

    for (const c of chars) {
      if (t > blinkNext) {
        c.faceOpen.visible = false; c.faceClosed.visible = true;
        setTimeout(() => { c.faceOpen.visible = true; c.faceClosed.visible = false; }, 140);
        blinkNext = t + 2600 + Math.random() * 2600;
      }

      if (c.action) {
        const kind = c.action.type;
        const durA = c.action.dur ?? 2200;
        const elapsed = durA - Math.max(0, c.action.until - t);
        c.armL.rotation.x = 0; c.armR.rotation.x = 0;
        c.armL.rotation.z = 0; c.armR.rotation.z = 0;
        c.legL.rotation.x = 0; c.legR.rotation.x = 0;
        c.group.rotation.x = 0;
        if (kind === 'eat') {
          c.armR.rotation.x = -2.4 * Math.abs(Math.sin(t / 160));
        } else if (kind === 'wave') {
          c.armR.rotation.z = 2.3 + Math.sin(t / 120) * 0.5;
          c.armR.rotation.x = -0.4;
        } else if (kind === 'kiss') {
          c.armR.rotation.x = -2.7;
          c.group.rotation.y = c.dir + Math.sin(t / 300) * 0.15;
        } else if (kind === 'heart') {
          c.armL.rotation.x = -2.5; c.armR.rotation.x = -2.5;
          c.armL.rotation.z = 0.5; c.armR.rotation.z = -0.5;
          c.group.position.y = Math.abs(Math.sin(t / 260)) * 0.25;
        } else if (kind === 'laugh') {
          c.group.position.y = Math.abs(Math.sin(t / 100)) * 0.3;
          c.group.rotation.x = Math.sin(t / 140) * 0.14;
        } else if (kind === 'ride' && c.action.ride) {
          const rd = c.action.ride;
          const u = Math.min(1, elapsed / durA);
          const e2 = u * u * (3 - 2 * u);
          const px = lerp(rd.base[0], rd.dest[0], e2);
          const pz = lerp(rd.base[1], rd.dest[1], e2);
          const py = lerp(rd.yFrom, rd.yTo, e2) + Math.abs(Math.sin(t / 140)) * 0.08;
          c.group.position.set(px, py, pz);
          c.group.rotation.y = Math.PI;
          c.legL.rotation.x = Math.sin(t / 110) * 0.22;
          c.legR.rotation.x = -Math.sin(t / 110) * 0.22;
          if (u > 0.55 && !rd.waved) {
            rd.waved = true;
            floatText({ x: px, z: pz - 1.6 }, '🙌 ¡Planta alta!');
            heartsFx({ x: px, z: pz }, 3);
            addHearts(3);
            beep(760, 0.1);
          }
        } else if (kind === 'dance') {
          c.group.rotation.y = c.dir + Math.sin(t / 130) * 0.7;
          c.group.position.y = Math.abs(Math.sin(t / 130)) * 0.35;
          c.armL.rotation.x = -2.6; c.armR.rotation.x = -2.6;
        } else if (kind === 'sit') {
          c.group.position.y = -0.25;
          c.legL.rotation.x = -1.4; c.legR.rotation.x = -1.4;
        } else if (kind === 'sleep' && c.action.bed) {
          // 0-0.6s sube a la cama; 2.8-3.4s baja
          const climbIn = Math.min(1, elapsed / 600);
          const climbOut = Math.max(0, (elapsed - 2800) / 600);
          const k = Math.min(climbIn, 1 - climbOut);
          const bed = c.action.bed;
          c.group.position.set(lerp(c.x, bed.x, k), bed.y * k, lerp(c.z, bed.z, k));
          c.group.rotation.x = (-Math.PI / 2) * k;
          c.group.rotation.y = c.dir;
        }
        if (elapsed >= durA) {
          const rideEnd = kind === 'ride' ? c.action.ride : undefined;
          const wasSleep = kind === 'sleep' && c.action.bed && c.action.back;
          const back = c.action.back;
          c.action = undefined;
          c.group.rotation.x = 0;
          c.group.position.y = floorY(c.floor);
          c.armL.rotation.x = 0; c.armR.rotation.x = 0;
          c.armL.rotation.z = 0; c.armR.rotation.z = 0;
          c.legL.rotation.x = 0; c.legR.rotation.x = 0;
          c.idleNext = performance.now() + 6000 + Math.random() * 9000;
          if (rideEnd) {
            c.x = rideEnd.dest[0];
            c.z = rideEnd.dest[1];
            c.floor = rideEnd.to;
            c.dir = Math.PI;
            c.group.position.set(c.x, floorY(c.floor), c.z);
            persistPositions();
          }
          if (wasSleep && back) {
            // despierta al pie de la cama y vuelve andando a la estación
            const bed = def.bedSpot!;
            c.x = bed.x + 1.6;
            c.z = bed.z + 1.4;
            c.group.position.set(c.x, 0, c.z);
            c.walkTo = { x: back.x, z: back.z };
          }
        }
        continue;
      }

      if (c.walkTo) {
        const dx = c.walkTo.x - c.x;
        const dz = c.walkTo.z - c.z;
        const d = Math.hypot(dx, dz);
        if (d < 0.06) {
          const after = c.walkTo.after;
          c.walkTo = undefined;
          persistPositions();
          const door = (def.doors ?? []).find((dd) => Math.hypot(c.x - dd.x, c.z - dd.z) < dd.r);
          if (door) enterDoor(c, door);
          after?.();
        } else {
          c.x += (dx / d) * 2.4 * dt;
          c.z += (dz / d) * 2.4 * dt;
          c.dir = Math.atan2(dx, dz);
          const step = Math.sin(t / 90);
          c.legL.rotation.x = step * 0.7;
          c.legR.rotation.x = -step * 0.7;
          c.armL.rotation.x = -step * 0.5;
          c.armR.rotation.x = step * 0.5;
          if (!c.swimming) c.group.position.y = floorY(c.floor) + Math.abs(step) * 0.09;
          applyWater(c, t);
        }
      } else {
        // pasea sola un ratito (estilo Livly/ZEPETO: el mundo vive sin tocarla)
        if (t > c.idleNext) {
          c.idleNext = t + 8000 + Math.random() * 10000;
          const fb = FLOORS[c.floor] ?? { minX: -HX, maxX: HX, minZ: HZ1, maxZ: HZ2 };
          let tz = fb.minZ + Math.random() * (fb.maxZ - fb.minZ);
          if (c.floor === 0 && def.water && tz < def.water.z + 1.4) tz = def.water.z + 1.8 + Math.random() * 2.5;
          c.walkTo = {
            x: fb.minX + Math.random() * (fb.maxX - fb.minX),
            z: Math.min(tz, fb.maxZ),
          };
        }
        c.group.scale.y = 1 + Math.sin(t / 420 + c.x) * 0.012;
        c.group.position.y = floorY(c.floor);
        c.legL.rotation.x = 0; c.legR.rotation.x = 0;
        c.armL.rotation.x = 0; c.armR.rotation.x = 0;
      }
      c.group.position.x = c.x;
      c.group.position.z = c.z;
      c.group.rotation.y += (c.dir - c.group.rotation.y) * Math.min(1, dt * 10);
    }

    renderer.render(scene, camera);
  }

  // API de depuración/automatización (útil para tests): window.__mimi3d.goStation('cama')
  (window as unknown as Record<string, unknown>).__mimi3d = {
    defId: def.id,
    stations: def.stations.map((s) => s.id),
    goStation(id: string) {
      const st = def.stations.find((x) => x.id === id);
      const c = chars[selected];
      if (!st || !c || c.action || c.walkTo) return false;
      c.walkTo = { x: st.x, z: st.z, after: () => doAction(c, st) };
      return true;
    },
    petPos: () => pets.map((p) => ({ name: p.def.name, x: +p.x.toFixed(2), z: +p.z.toFixed(2) })),
    charState: () => chars.map((c) => ({ name: c.name, x: +c.x.toFixed(2), z: +c.z.toFixed(2), floor: c.floor, action: c.action?.type ?? null, visible: c.group.visible })),
    playStars: () => starGame(chars[selected]),
    place(itemId: string, x: number, z: number) {
      decorList.push({ uid: Math.random().toString(36).slice(2, 9), item: itemId, x, z });
      saveDecor();
      renderDecorations();
      return decorList.length;
    },
    useFurn() {
      const d = decorList.find((x) => ITEM_FUNC[x.item]);
      const c = chars[selected];
      if (!d || !c || c.action || c.walkTo) return false;
      const fn = ITEM_FUNC[d.item];
      const st: StationDef = { id: d.item, label: d.item, x: d.x, z: d.z, need: fn.need, boost: fn.boost, anim: fn.anim, msgs: fn.msgs };
      c.walkTo = { x: d.x + 1, z: d.z + 1, after: () => { doAction(c, st, { x: d.x, z: d.z }); addHearts(); } };
      return true;
    },
    go(x: number, z: number) {
      const c = chars[selected];
      if (!c) return false;
      c.action = undefined;
      c.walkTo = { x, z };
      return true;
    },
    ride(id: string) {
      const lf = (def.lifts ?? []).find((x) => x.id === id);
      const c = chars[selected];
      if (!lf || !c || c.floor !== lf.from) return false;
      c.action = undefined;
      c.walkTo = { x: lf.base[0], z: lf.base[1], after: () => startRide(c, lf) };
      return true;
    },
    board(id: string) {
      const vf = (def.vehicles ?? []).find((x) => x.id === id);
      const c = chars[selected];
      if (!vf || !c) return false;
      c.action = undefined;
      c.walkTo = { x: vf.x, z: vf.z, after: () => boardVehicle(c, vf) };
      return true;
    },
  };

  function resize() {
    const w = mount.clientWidth;
    const h = Math.max(320, Math.round(w * 0.62));
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();
  renderDecorations();
  if ((def.stations ?? []).length === 0 && decorList.length === 0 && def.id !== 'ciudad') {
    setTimeout(() => {
      const c = chars[selected];
      if (c) floatText(c, '🛋️ Está vacío: pulsa DECORAR, elige sección y coloca muebles… ¡y luego tócalos para usarlos!');
    }, 1200);
  }
  renderHud();
  animate();
  window.addEventListener('pagehide', persistPositions);
}
