// Definiciones 3D de los 8 lugares de Mimi World (datos puros; el motor está en game3d.ts).
// Suelo 26x18 como máximo; pared trasera en z≈-8; la cámara mira desde +z.

import type { Loc3, Prop } from './game3d';

const wallSeg = (w: number, d: number, x: number, z: number, h = 3): Prop[] => [
  { kind: 'box', args: [w, h, d], color: '#f4f4f6', pos: [x, h / 2, z] },
];

const bedAt = (x: number, z: number, blanket: string, _v = 0): Prop[] => {
  void _v;
  return [
    { kind: 'box', args: [3.4, 0.5, 2.4], color: '#b5793f', pos: [x, 0.25, z] },
    { kind: 'box', args: [3.3, 0.35, 2.3], color: '#fff', pos: [x, 0.68, z] },
    { kind: 'box', args: [3.35, 0.22, 1.6], color: blanket, pos: [x, 0.92, z + 0.35] },
    { kind: 'box', args: [1.1, 0.26, 0.6], color: '#fff', pos: [x - 1, 0.98, z - 0.85] },
    { kind: 'box', args: [1.1, 0.26, 0.6], color: '#fff', pos: [x + 1, 0.98, z - 0.85] },
    { kind: 'box', args: [3.6, 1.5, 0.3], color: '#8a5a2c', pos: [x, 0.75, z - 1.3] },
  ];
};

const spiralStairs = (r: number, cx: number, n: number, rise: number): Prop[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 1.6;
    return {
      kind: 'box' as const,
      args: [1.5, 0.22, 0.9],
      color: i % 2 ? '#e3e1ea' : '#d9d7e0',
      pos: [cx + Math.cos(a) * r, 0.3 + i * rise, -3.6 + Math.sin(a) * r * 0.8],
      rot: [0, -a, 0] as [number, number, number],
    };
  });

const railingRow = (x1: number, x2: number, z: number, h = 1): Prop[] => {
  const posts: Prop[] = [];
  for (let x = x1; x <= x2; x += 1.1) {
    posts.push({ kind: 'box', args: [0.12, h, 0.12], color: '#8a8a9a', pos: [x, h / 2, z] });
  }
  posts.push({ kind: 'box', args: [x2 - x1, 0.14, 0.22], color: '#3a2f4a', pos: [(x1 + x2) / 2, h, z] });
  return posts;
};

const railingArc = (cx: number, cz: number, r: number, a0: number, a1: number): Prop[] => {
  const out: Prop[] = [];
  const n = 10;
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    out.push({ kind: 'box', args: [0.12, 1.1, 0.12], color: '#8a8a9a', pos: [cx + Math.cos(a) * r, 0.55, cz + Math.sin(a) * r] });
  }
  return out;
};


const wallSet = (back = '#ffe9d6', side = '#ffdfc4'): Prop[] => [
  { kind: 'box', args: [26, 6, 0.3], color: back, pos: [0, 3, -8.15] },
  { kind: 'box', args: [0.3, 6, 18], color: side, pos: [-13.15, 3, 0] },
  { kind: 'box', args: [0.3, 6, 18], color: side, pos: [13.15, 3, 0] },
];

const tree = (x: number, z: number): Prop[] => [
  { kind: 'cyl', args: [0.35, 0.45, 2.4], color: '#a06a3a', pos: [x, 1.2, z] },
  { kind: 'sphere', args: [1.7], color: '#5fb86b', pos: [x, 3.4, z] },
];

const flower = (x: number, z: number, c: string): Prop => ({ kind: 'sphere', args: [0.35], color: c, pos: [x, 0.35, z] });

// ---------- helpers de ciudad ----------
const lamp = (x: number, z: number): Prop[] => [
  { kind: 'cyl', args: [0.09, 0.12, 3.2], color: '#3a2f4a', pos: [x, 1.6, z] },
  { kind: 'sphere', args: [0.28], color: '#ffe9a0', pos: [x, 3.35, z], tag: 'lamps' },
];
const bench = (x: number, z: number, r = 0): Prop[] => [
  { kind: 'box', args: [1.6, 0.16, 0.6], color: '#b5793f', pos: [x, 0.55, z], rot: [0, r, 0] },
  { kind: 'box', args: [1.6, 0.6, 0.14], color: '#b5793f', pos: [x, 0.9, z - 0.24], rot: [0, r, 0] },
];
const streetTree = (x: number, z: number): Prop[] => [
  { kind: 'cyl', args: [0.24, 0.3, 1.5], color: '#a06a3a', pos: [x, 0.85, z] },
  { kind: 'sphere', args: [1.15], color: '#57a860', pos: [x, 2.6, z] },
];
const car = (x: number, z: number, c: string): Prop[] => [
  { kind: 'box', args: [2.6, 0.7, 1.4], color: c, pos: [x, 0.6, z] },
  { kind: 'box', args: [1.4, 0.6, 1.3], color: '#d9e8f4', pos: [x - 0.2, 1.2, z] },
  ...[[0.8, 0.5], [0.8, -0.5], [-0.9, 0.5], [-0.9, -0.5]].map(([wx, wz]): Prop => ({ kind: 'cyl', args: [0.32, 0.32, 0.2], color: '#2f2740', pos: [x + wx, 0.32, z + wz], rot: [Math.PI / 2, 0, 0] })),
];
const house = (x: number, z: number, w: number, h: number, d: number, wall: string, roof: string, name: string): Prop[] => [
  { kind: 'box', args: [w, h, d], color: wall, pos: [x, h / 2, z], twoSided: true },
  { kind: 'cone', args: [Math.max(w, d) * 0.76, h * 0.6], color: roof, pos: [x, h + h * 0.28, z], rot: [0, Math.PI / 4, 0] },
  { kind: 'plane', args: [w * 0.22, h * 0.55], color: '#5a3a2c', pos: [x, h * 0.28, z + d / 2 + 0.06], trans: false },
  ...[-0.3, 0.3].map((fx): Prop => ({ kind: 'plane', args: [w * 0.15, h * 0.24], color: '#9fd8ff', pos: [x + fx * w, h * 0.62, z + d / 2 + 0.06], trans: false, tag: 'windows' })),
  { kind: 'text', args: [36], color: '#5a4a3a', text: name, pos: [x, h + h * 0.9, z + d / 2] },
];
const flatBlock = (x: number, z: number, w: number, h: number, d: number, wall: string, name: string, extra: Prop[] = []): Prop[] => [
  { kind: 'box', args: [w, h, d], color: wall, pos: [x, h / 2, z], twoSided: true },
  { kind: 'box', args: [w + 0.6, 0.4, d + 0.6], color: '#f4f2ee', pos: [x, h + 0.2, z] },
  { kind: 'plane', args: [w * 0.22, h * 0.5], color: '#5a3a2c', pos: [x, h * 0.25, z + d / 2 + 0.06], trans: false },
  ...Array.from({ length: 3 }, (_, k): Prop => ({ kind: 'plane', args: [w * 0.18, h * 0.3], color: '#8fb8d8', pos: [x - w * 0.3 + k * w * 0.3, h * 0.62, z + d / 2 + 0.06], trans: false, tag: 'windows' })),
  { kind: 'text', args: [36], color: '#c94f4f', text: name, pos: [x, h + 1.1, z + d / 2] },
  ...extra,
];

export const LOC3: Loc3[] = [
    {
    id: 'ciudad',
    name: 'La Ciudad',
    emoji: '🏙️',
    sky: '#f2ece2',
    ground: { w: 112, d: 84, color: '#93c98a' },
    cam: [0, 44, 76],
    lookAt: [0, 2, -2],
    fog: [70, 200],
    night: true,
    spawns: [[-4, 8], [4, 10], [0, 14]],
    stations: [
      { id: 'fuente', label: '⛲ Fuente', x: 6, z: 2.2, need: 'happy', boost: 26, anim: 'dance', msgs: ['⛲ ¡Bailas junto a la fuente!', '💦 El agua hace un arco bonito.', '🕊️ Las palomas aplauden (más o menos).'] },
      { id: 'banco', label: '🪑 Banco', x: -3, z: 11, need: 'energy', boost: 20, anim: 'sit', msgs: ['🪑 Ves pasar los coches desde el banco.', '🍦 Pasa un heladero callejero.', '🌆 La ciudad es preciosa al atardecer.'] },
    ],
    exits: [
      { label: '🏠 Mi Casa', x: -42, z: -11.5, to: 'casa' },
      { label: '🏛️ Mansión', x: -28, z: -11.5, to: 'mansion' },
      { label: '🎒 Escuela', x: -14, z: -11.5, to: 'colegio' },
      { label: '💇 Pelu', x: -2, z: -11.5, to: 'pelu' },
      { label: '🛍️ Centro', x: 11, z: -11.5, to: 'centro' },
      { label: '🏥 Hospital', x: 25, z: -11.5, to: 'hospital' },
      { label: '🐶 Mascotas', x: 41, z: -3.5, to: 'mascotas' },
      { label: '🌳 Parque', x: -32, z: 19, to: 'parque' },
      { label: '🏖️ Playa', x: 2, z: 25.5, to: 'playa' },
    ],
    vehicles: [
      { id: 'bus', label: '🚌 Autobús', x: -46.5, z: -6.5, tag: 'bus', dx: 90, dz: 0, msgs: ['🚌 ¡El bus te deja junto al hospital!', '🏁 Final de línea: ¡buen viaje!'] },
    ],
    npcs: [
      { name: 'Prof. Sol', parts: { skin: 'moreno', hair: 'castano', eyes: 'normal', mouth: 'sonrisa', clothes: 'camiseta', accessory: 'gafas' }, x: -14, z: -6, wander: [[-16, -6], [-12, -5], [-14, -8]], msgs: ['🍎 "¡Cuidado con el paso de peatones!"', '📚 "Hoy toca dibujar la ciudad."'] },
      { name: 'Enf. Ana', parts: { skin: 'claro', hair: 'castano', eyes: 'feliz', mouth: 'sonrisa', clothes: 'camiseta', accessory: 'gorroenf' }, x: 25, z: -6, wander: [[23, -6], [27, -5], [25, -8]], msgs: ['👩‍⚕️ "Pásate por el hospital si te duele algo."', '💊 "¡Sonríe, que senta bien!"'] },
    ],
    pets: [
      { id: 'calle', name: 'Copito', color: '#fff', x: 6, z: 10, wander: [[6, 10], [-2, 9], [10, 13], [2, 15]], msgs: ['🐩 Copito pasea por la plaza.', '🎀 Su lazo se ve desde el otro lado de la calle.'] },
    ],
    props: [
      // base y aceras
      { kind: 'box', args: [114, 1, 86], color: '#d9cfbe', pos: [0, -0.5, 0] },
      // CALLE principal este-oeste con medianera y pasos
      { kind: 'box', args: [112, 0.14, 7], color: '#4a4a58', pos: [0, 0.07, -10] },
      ...Array.from({ length: 15 }, (_, k): Prop => ({ kind: 'box', args: [2.4, 0.16, 0.4], color: '#f4f0e0', pos: [-52 + k * 7.5, 0.16, -10] })),
      { kind: 'box', args: [7, 0.14, 30], color: '#4a4a58', pos: [6, 0.07, 6] },
      ...Array.from({ length: 4 }, (_, k): Prop => ({ kind: 'box', args: [0.4, 0.16, 2.2], color: '#f4f0e0', pos: [6, 0.16, -3 + k * 2.6] })),
      // plaza central con fuente
      { kind: 'cyl', args: [9, 9.2, 0.12], color: '#e3ddd0', pos: [6, 0.07, 8] },
      { kind: 'cyl', args: [3.2, 3.4, 0.6], color: '#cfe0ea', pos: [6, 0.3, 8] },
      { kind: 'cyl', args: [2.7, 2.7, 0.12], color: '#5ab8e8', pos: [6, 0.62, 8] },
      { kind: 'cyl', args: [0.4, 0.55, 1.7], color: '#a8c4d8', pos: [6, 1.4, 8] },
      { kind: 'cyl', args: [1.2, 1, 0.3], color: '#cfe0ea', pos: [6, 2.3, 8] },
      { kind: 'sphere', args: [0.4], color: '#bfeaff', pos: [6, 2.75, 8] },
      ...bench(13.5, 8, -Math.PI / 2), ...bench(-1.5, 8, Math.PI / 2),
      // EDIFICIOS DE LA FILA NORTE
      ...house(-42, -16, 9, 5.6, 8, '#f0c8b0', '#a8543a', '🏠'),
      { kind: 'box', args: [1.2, 2.4, 1.2], color: '#c98a70', pos: [-39.5, 7.6, -16] },
      ...house(-28, -16.5, 11, 7, 9, '#f4efe4', '#c96f4a', '🏛️'),
      { kind: 'cyl', args: [0.4, 0.45, 4.6], color: '#fffdf6', pos: [-31.5, 2.3, -11.6] },
      { kind: 'cyl', args: [0.4, 0.45, 4.6], color: '#fffdf6', pos: [-24.5, 2.3, -11.6] },
      { kind: 'box', args: [8, 0.6, 1.4], color: '#efe6d2', pos: [-28, 5.0, -11.9] },
      ...house(-14, -16, 10, 6.4, 8, '#a85a4a', '#efe6d2', '🎒'),
      ...flatBlock(-2, -16, 8, 5, 7, '#ffd9e8', '💇', [
        { kind: 'box', args: [8.2, 0.9, 1.2], color: '#c9576b', pos: [-2, 3.6, -12.2] },
        { kind: 'cyl', args: [0.35, 0.35, 1.6], color: '#f4f4f6', pos: [0.8, 0.8, -11.6], rot: [Math.PI / 2, 0, 0] },
      ]),
      ...flatBlock(11, -16.5, 10, 6.6, 8, '#e8e4da', '🛍️', [
        { kind: 'box', args: [1.8, 4.6, 1], color: '#9a96a5', pos: [13.5, 2.3, -11.9], rot: [0.5, 0, 0] },
      ]),
      ...flatBlock(25, -16.5, 10, 7.2, 8, '#eef6fb', '🏥 H', [
        { kind: 'box', args: [1.3, 0.45, 0.5], color: '#ff5c5c', pos: [25, 8.3, -12.4] },
        { kind: 'box', args: [0.45, 1.3, 0.5], color: '#ff5c5c', pos: [25, 8.3, -12.4] },
        { kind: 'box', args: [3, 0.14, 3], color: '#3a3a44', pos: [25, 7.55, -16.5] },
        { kind: 'box', args: [1.6, 0.2, 0.45], color: '#fff', pos: [25, 7.7, -16.5] },
        { kind: 'box', args: [0.45, 0.2, 1.6], color: '#fff', pos: [25, 7.7, -16.5] },
      ]),
      // zona mascotas (recinto) al este
      { kind: 'box', args: [11, 0.1, 9], color: '#7ec86f', pos: [43, 0.06, -4] },
      ...house(46, -6, 5, 3.4, 4, '#c9915a', '#7a8896', ''),
      ...Array.from({ length: 8 }, (_, k): Prop => ({ kind: 'box', args: [0.16, 1.5, 0.16], color: '#c9915a', pos: [37.6 + k * 1.45, 0.75, 0.6] })),
      { kind: 'box', args: [11, 0.14, 0.14], color: '#b5793f', pos: [43, 1.4, 0.6] },
      // PARQUE suroeste
      { kind: 'cyl', args: [12, 12.2, 0.1], color: '#7ec86f', pos: [-30, 0.06, 26] },
      ...streetTree(-36, 22), ...streetTree(-24, 20), ...streetTree(-32, 31), ...streetTree(-22, 30),
      ...house(-32, 26, 4, 2.6, 4, '#b8323c', '#f5b942', '🎠'),
      ...bench(-27, 25, 0.4), ...bench(-35, 27, -0.5),
      ...lamp(-30, 18),
      // PLAYA sur: mar, arena y cabaña
      { kind: 'box', args: [60, 0.08, 16], color: '#4aa8e0', pos: [-20, 0.05, 36] },
      { kind: 'box', args: [60, 0.06, 5], color: '#f2dfa8', pos: [-20, 0.06, 26.5] },
      ...house(-14, 30, 5, 2.8, 4, '#c9915a', '#d8b56a', '🏖️'),
      { kind: 'cone', args: [2.2, 1.1], color: '#4a90d8', pos: [-8, 2.2, 28] },
      { kind: 'cyl', args: [0.09, 0.09, 2.2], color: '#b5793f', pos: [-8, 1.1, 28] },
      ...streetTree(-22, 29), ...streetTree(-34, 30),
      // autobus de la ciudad (se puede abordar)
      { kind: 'box', args: [7.6, 2.2, 2.6], color: '#f5b942', pos: [-50, 1.5, -10.2], tag: 'bus' },
      { kind: 'box', args: [7.8, 0.4, 2.7], color: '#fffdf6', pos: [-50, 2.8, -10.2], tag: 'bus' },
      { kind: 'plane', args: [1.1, 0.9], color: '#5a3a2c', pos: [-47.3, 1.4, -8.85], trans: false, tag: 'bus' },
      ...[-52.6, -51.4, -50.2, -49].map((x): Prop => ({ kind: 'plane', args: [1, 0.9], color: '#9fd8ff', pos: [x, 1.9, -8.85], trans: false, tag: 'bus' })),
      ...[-52.4, -48].map((x): Prop => ({ kind: 'cyl', args: [0.6, 0.6, 0.3], color: '#2f2740', pos: [x, 0.6, -9.2], rot: [Math.PI / 2, 0, 0], tag: 'bus' })),
      ...[-52.4, -48].flatMap((x): Prop[] => [
        { kind: 'cyl', args: [0.6, 0.6, 0.3], color: '#2f2740', pos: [x, 0.6, -11.2], rot: [Math.PI / 2, 0, 0], tag: 'bus' },
      ]),
      { kind: 'box', args: [0.5, 0.3, 0.12], color: '#ffe9a0', pos: [-46.2, 1.2, -8.9], trans: false, tag: 'bus' },
      // arbolito y farolas a lo largo de la calle
      ...streetTree(-50, -5), ...streetTree(-20, -5), ...streetTree(-6, -5), ...streetTree(18, -5), ...streetTree(34, -5), ...streetTree(50, -5),
      ...lamp(-20, -13), ...lamp(18, -13), ...lamp(6, 14),
      // coches aparcados y circulando
      ...car(-36, -6.2, '#ff6b6b'), ...car(14, -6.2, '#5a8bd8'), ...car(46, -12, '#8ae08a'), ...car(-28, -10.5, '#ffd45e'),
      // setos y macizos de flores
      ...[-48, -44, 20, 24, 28].map((x): Prop => ({ kind: 'sphere', args: [0.8], color: '#4d9e5f', pos: [x, 0.5, -14.5] })),
      ...[[-10, 12], [12, 16], [0, 18]].flatMap(([x, z]): Prop[] => [
        { kind: 'cyl', args: [0.9, 1, 0.4], color: '#d9cfbe', pos: [x, 0.2, z] },
        { kind: 'sphere', args: [0.5], color: '#ff8fb1', pos: [x - 0.3, 0.55, z] },
        { kind: 'sphere', args: [0.5], color: '#ffd45e', pos: [x + 0.3, 0.55, z + 0.2] },
      ]),
      // cartel de bienvenida
      { kind: 'box', args: [7.5, 0.35, 0.5], color: '#5a8bd8', pos: [6, 4.6, 18] },
      { kind: 'cyl', args: [0.18, 0.18, 4.6], color: '#8a5a2c', pos: [2.5, 2.3, 18] },
      { kind: 'cyl', args: [0.18, 0.18, 4.6], color: '#8a5a2c', pos: [9.5, 2.3, 18] },
      { kind: 'text', args: [44], color: '#fffdf6', text: '🏙️ CIUDAD MIMI', pos: [6, 6.3, 18] },
    ],
  },
  {
    id: 'casa',
    name: 'Mi Casa',
    emoji: '🏠',
    sky: '#efe9e2',
    ground: { w: 26, d: 18, color: '#c89058' },
    props: [
      { kind: 'box', args: [28, 0.9, 20], color: '#d9cfbf', pos: [0, -0.46, 0] },
      ...wallSet('#efc0a8', '#e9b49b'),
      // puerta principal con marco y picaporte
      { kind: 'box', args: [2.4, 4.2, 0.4], color: '#fff', pos: [5.5, 2.1, -7.9] },
      { kind: 'box', args: [1.8, 3.6, 0.42], color: '#6d4426', pos: [5.5, 1.8, -7.85] },
      { kind: 'sphere', args: [0.12], color: '#ffd45e', pos: [6.1, 1.8, -7.6] },
      // ventana tipo bay window con cortinas
      { kind: 'box', args: [4.4, 3, 0.3], color: '#fff', pos: [-5.5, 3.1, -7.95] },
      { kind: 'plane', args: [3.8, 2.4], color: '#9fd8ff', pos: [-5.5, 3.1, -7.75] },
      { kind: 'box', args: [0.5, 2.8, 0.2], color: '#c94f4f', pos: [-7.3, 3.1, -7.7] },
      { kind: 'box', args: [0.5, 2.8, 0.2], color: '#c94f4f', pos: [-3.7, 3.1, -7.7] },
      // escalera en la esquina derecha
      ...[0, 1, 2, 3, 4, 5].map((i): Prop => ({ kind: 'box', args: [3, 0.5, 1], color: '#c9b18a', pos: [10.2, 0.25 + i * 0.55, -6.5 + i * 1] })),
      { kind: 'box', args: [0.22, 3.8, 0.22], color: '#8a5a2c', pos: [8.9, 1.1, -6.2] },
      { kind: 'box', args: [0.22, 3.8, 0.22], color: '#8a5a2c', pos: [8.9, 3.4, -1.4] },
      { kind: 'box', args: [0.2, 0.2, 5.4], color: '#8a5a2c', pos: [8.9, 4.9, -3.8] },
      // lámpara de techo (araña)
      { kind: 'cyl', args: [0.08, 0.08, 1.2], color: '#3a2f4a', pos: [-7, 5.4, 0] },
      { kind: 'sphere', args: [0.55], color: '#ffe9a0', pos: [-7, 4.6, 0] },
      // sofá teal de dibujo clásico
      { kind: 'box', args: [3.6, 0.8, 1.7], color: '#3f8fbf', pos: [-7.5, 0.55, 1.4] },
      { kind: 'box', args: [3.6, 1.2, 0.5], color: '#5aaed6', pos: [-7.5, 1.2, 2.4] },
      { kind: 'box', args: [0.5, 1.1, 1.7], color: '#3f8fbf', pos: [-9.4, 0.85, 1.4] },
      { kind: 'box', args: [0.5, 1.1, 1.7], color: '#3f8fbf', pos: [-5.6, 0.85, 1.4] },
      // TV con mueble
      { kind: 'box', args: [2.6, 1.6, 0.25], color: '#2f2740', pos: [-11.9, 2.1, -1] },
      { kind: 'plane', args: [2.2, 1.2], color: '#6bdcff', pos: [-11.72, 2.1, -1] },
      { kind: 'box', args: [2.8, 0.8, 0.9], color: '#8a5a2c', pos: [-11.8, 0.4, -1] },
      // alfombra de baile
      { kind: 'cyl', args: [2.6, 2.6, 0.05], color: '#b06ab0', pos: [-9.5, 0.03, 4] },
      // cama del rincón (dormitorio)
      { kind: 'box', args: [3.2, 0.5, 2.2], color: '#b5793f', pos: [-9.8, 0.25, -5.8] },
      { kind: 'box', args: [3.1, 0.35, 2.1], color: '#fff', pos: [-9.8, 0.68, -5.8] },
      { kind: 'box', args: [3.15, 0.22, 1.4], color: '#ff9ec4', pos: [-9.8, 0.92, -5.4] },
      { kind: 'box', args: [1.2, 0.25, 0.6], color: '#fff', pos: [-10.6, 0.98, -6.6] },
      { kind: 'box', args: [0.3, 1.6, 2.4], color: '#8a5a2c', pos: [-11.4, 0.8, -5.8] },
      // nevera cocina rincón
      { kind: 'box', args: [1.5, 2.9, 1.3], color: '#e7f4ff', pos: [11.2, 1.45, -3] },
      { kind: 'box', args: [0.12, 0.8, 0.12], color: '#6f9cc0', pos: [10.4, 1.9, -2.6] },
      // mesa y lámpara de pie
      { kind: 'box', args: [1.8, 0.14, 1.1], color: '#b5793f', pos: [3, 0.95, 4.5] },
      { kind: 'cyl', args: [0.12, 0.12, 2.6], color: '#3a2f4a', pos: [-5.4, 1.3, 3.8] },
      { kind: 'cone', args: [0.7, 0.9], color: '#ffd45e', pos: [-5.4, 2.9, 3.8] },
      // plantas
      { kind: 'cone', args: [0.8, 2], color: '#5fb86b', pos: [11.5, 1.4, 4] },
      { kind: 'cyl', args: [0.45, 0.4, 0.9], color: '#c96a3b', pos: [11.5, 0.45, 4] },
    ],
    stations: [
      { id: 'nevera', label: '🍕 Comer', x: 9.9, z: -1.6, need: 'hunger', boost: 40, anim: 'eat', msgs: ['🍕 ¡Ñam ñam!', '🥛 ¡Leche fresquita!', '🍎 ¡Cric cric!'] },
      { id: 'cama', label: '😴 Dormir', x: -8.4, z: -4.2, need: 'energy', boost: 45, anim: 'sleep', msgs: ['😴 ¡Qué buen sueño!', '🌙 Dulces sueños.', '⚡ ¡Energía recargada!'] },
      { id: 'sofa', label: '🧸 Sofá', x: -7.5, z: 3.4, need: 'energy', boost: 22, anim: 'sit', msgs: ['🛋️ Qué blandito.', '📖 Un rato de lectura.', '🐈 Ronronea con el gatito.'] },
      { id: 'tele', label: '🕺 Bailar', x: -9.5, z: 4.2, need: 'happy', boost: 35, anim: 'dance', msgs: ['🕺 ¡Tu mejor paso!', '🎶 La la la~', '💃 ¡Aplausos!'] },
    ],
    bedSpot: { x: -9.8, z: -5.8, y: 0.95 },
    pets: [
      { id: 'toby', name: 'Toby', color: '#e8b25c', x: -2, z: 5, wander: [[-7.5, 4.5], [0, 6], [4, 3], [-3, 1], [7, 0]], msgs: ['🐶 ¡Guau guau!', '🦴 ¡Trae su hueso!', '🐾 Pide mimos.'] },
    ],
    spawns: [[-4, 5], [1, 6], [5, 4]],
  },
  {
    id: 'parque',
    name: 'Parque',
    emoji: '🌳',
    sky: '#efe9e2',
    ground: { w: 30, d: 24, color: '#8ecf76' },
    props: [
      { kind: 'box', args: [32, 0.9, 26], color: '#d9cfbf', pos: [0, -0.46, 0] },
      // gran plaza central circular
      { kind: 'cyl', args: [7, 7, 0.07], color: '#e3e1ea', pos: [0, 0.035, -2] },
      // camino radial sur y este/oeste
      { kind: 'box', args: [2.4, 0.07, 8], color: '#ddd5c8', pos: [0, 0.035, 5.4] },
      { kind: 'box', args: [8, 0.07, 2.4], color: '#ddd5c8', pos: [-8.6, 0.035, -2] },
      { kind: 'box', args: [8, 0.07, 2.4], color: '#ddd5c8', pos: [8.6, 0.07, -2] },
      // FUENTE monumental
      { kind: 'cyl', args: [3.1, 3.3, 0.7], color: '#cfe0ea', pos: [0, 0.35, -2] },
      { kind: 'cyl', args: [2.7, 2.7, 0.12], color: '#4aa8e0', pos: [0, 0.66, -2] },
      { kind: 'cyl', args: [0.45, 0.6, 1.7], color: '#dfe6ee', pos: [0, 1.5, -2] },
      { kind: 'cyl', args: [1.15, 0.95, 0.3], color: '#cfe0ea', pos: [0, 2.4, -2] },
      { kind: 'cyl', args: [0.95, 0.95, 0.1], color: '#7fd0f7', pos: [0, 2.58, -2] },
      { kind: 'sphere', args: [0.3], color: '#bfeaff', pos: [0, 3.0, -2] },
      // dos estanques gemelos con Nenúfares
      ...[[-7, 4.6], [7, 4.6]].flatMap(([x, z]): Prop[] => [
        { kind: 'cyl', args: [2, 2.15, 0.5], color: '#cfe0ea', pos: [x, 0.25, z] },
        { kind: 'cyl', args: [1.65, 1.65, 0.12], color: '#5ab8e8', pos: [x, 0.46, z] },
        { kind: 'sphere', args: [0.3], color: '#5fb86b', pos: [x - 0.6, 0.52, z + 0.3] },
        { kind: 'sphere', args: [0.22], color: '#5fb86b', pos: [x + 0.7, 0.52, z - 0.4] },
      ]),
      // kiosco de música
      { kind: 'cyl', args: [1.9, 2, 0.25], color: '#e3e1ea', pos: [-7, 0.13, -6.5] },
      ...[[0.9, 0.9], [-0.9, 0.9], [0.9, -0.9], [-0.9, -0.9]].map(([dx, dz]): Prop => ({ kind: 'cyl', args: [0.12, 0.12, 2.6], color: '#fffdf6', pos: [-7 + dx, 1.4, -6.5 + dz] })),
      { kind: 'cone', args: [2.3, 1.3], color: '#b8323c', pos: [-7, 3.3, -6.5] },
      { kind: 'cyl', args: [0.16, 0.16, 1.1], color: '#fffdf6', pos: [-7, 4.4, -6.5] },
      // bancos mirando a la fuente (círculo)
      ...[0, 60, 120, 180, 240, 300].map((deg): Prop => {
        const a = (deg * Math.PI) / 180;
        return { kind: 'box', args: [1.9, 0.5, 0.8], color: '#b5793f', pos: [Math.sin(a) * 5.7, 0.42, -2 + Math.cos(a) * 5.7], rot: [0, -a, 0] };
      }),
      // setos esféricos recortados en filas
      ...Array.from({ length: 9 }, (_, k): Prop => ({ kind: 'sphere', args: [0.85], color: '#4d9e5f', pos: [-12 + k * 3, 0.55, 10.4] })),
      ...Array.from({ length: 9 }, (_, k): Prop => ({ kind: 'sphere', args: [0.85], color: '#4d9e5f', pos: [-12 + k * 3, 0.55, -11.2] })),
      // cipreses al fondo
      ...[-10.5, -6, 6, 10.5].map((x): Prop => ({ kind: 'cone', args: [0.9, 4.6], color: '#3f8a4f', pos: [x, 2.3, -11.8] })),
      // árboles grandes en las esquinas
      ...tree(-12.5, 7), ...tree(12.5, 7), ...tree(-12.5, -9), ...tree(12.5, -9),
      // farolas del camino sur
      ...[1.8, 5.4, 9].flatMap((z): Prop[] => [
        { kind: 'cyl', args: [0.1, 0.12, 2.8], color: '#3a2f4a', pos: [2, 1.4, z] },
        { kind: 'sphere', args: [0.3], color: '#ffe9a0', pos: [2, 2.95, z] },
      ]),
      //flower beds junto a la plaza
      ...[[4.4, 3.4, '#ff6b8a'], [-4.4, 3.4, '#ffd45e'], [3.4, -6.4, '#ff8fb1'], [-3.4, -6.6, '#8ae08a']].flatMap(([x, y, c]): Prop[] => [
        { kind: 'cyl', args: [0.85, 0.95, 0.3], color: '#7a5230', pos: [x as number, 0.15, y as number] },
        { kind: 'sphere', args: [0.3], color: c as string, pos: [(x as number) - 0.25, 0.42, y as number] },
        { kind: 'sphere', args: [0.3], color: c as string, pos: [(x as number) + 0.28, 0.44, (y as number) + 0.2] },
      ]),
      // manta de picnic rosa junto al estanque izquierdo
      { kind: 'box', args: [2.6, 0.08, 2.4], color: '#ff8fa3', pos: [-7, 0.08, 7.2], rot: [0, 0.25, 0] },
      { kind: 'box', args: [0.7, 0.5, 0.7], color: '#8a5a2c', pos: [-6.2, 0.3, 7.6], rot: [0, 0.4, 0] },
    ],
    stations: [
      { id: 'fuente', label: '💦 Chapotear', x: 1.8, z: 0.6, need: 'happy', boost: 38, anim: 'dance', msgs: ['💦 ¡El chorro te salpica!', '🌈 Haces un arco con el agua.', '🐸 Las ranitas aplauden.'] },
      { id: 'picnic', label: '🧺 Picnic', x: -7, z: 6, need: 'hunger', boost: 40, anim: 'eat', msgs: ['🧺 ¡Bocadillos en la manta rosa!', '🍓 Fresas y limonada.', '🐿️ Una ardilla pide migas.'] },
      { id: 'banco', label: '🪑 Descansar', x: 5.2, z: -0.6, need: 'energy', boost: 24, anim: 'sit', msgs: ['🪑 El banco mira a la fuente.', '🎵 Se oye el kiosco de música.', '🕊️ Las palomas te hacen compañía.'] },
      { id: 'baile', label: '🕺 Plaza', x: 0, z: 2.6, need: 'happy', boost: 34, anim: 'dance', msgs: ['🕺 ¡La plaza entera te aplaude!', '✨ ¡Giras con la fuente de fondo!', '🎶 Todos se ponen a bailar.'] },
    ],
    pets: [
      { id: 'michi', name: 'Michi', color: '#f5b942', x: -4, z: 8, wander: [[-7, 7.5], [-2, 5], [5, 2], [8, 7], [0, -5]], msgs: ['🐈 ¡Prrrr al sol!', '🧶 Persigue una pluma.', '🌞 Siesta en el banco.'] },
      { id: 'lua', name: 'Lúa', color: '#a06a3a', x: 9, z: 8, wander: [[9, 8], [3, 8], [-3, 8.5], [7, 2]], msgs: ['🐕 ¡Corre entre los setos!', '🦴 Encontró una ramita perfecta.', '💦 Se mete al estanque... ¡menudo chapuzón!'] },
    ],
    spawns: [[-3, 6.5], [3, 7], [0, 8.5]],
    night: true,
    cam: [15, 15, 21],
    lookAt: [0, 0.5, -1],
  },
  {
    id: 'playa',
    name: 'Playa',
    emoji: '🏖️',
    sky: '#efe9e2',
    ground: { w: 30, d: 24, color: '#f2dfa8' },
    props: [
      { kind: 'box', args: [32, 0.9, 26], color: '#d9cfbf', pos: [0, -0.46, 0] },
      // el mar al fondo y su orilla
      { kind: 'plane', args: [46, 14], color: '#4aa8e0', pos: [0, 0.05, -14], rot: [-Math.PI / 2, 0, 0], trans: false },
      { kind: 'plane', args: [46, 2.2], color: '#8fd0f0', pos: [0, 0.06, -7.4], rot: [-Math.PI / 2, 0, 0], trans: false },
      // palmeras (tronco inclinado + corona de hojas)
      ...[[-12, -6, 0.16], [11, -5, -0.14], [-6, -8.5, 0.08], [6.5, -9, -0.1], [13, 1, -0.2]].flatMap(([x, z, lean]): Prop[] => {
        const fx = (x as number) + (lean as number) * 4;
        const fz = z as number;
        return [
          { kind: 'cyl', args: [0.22, 0.32, 2.4], color: '#a06a3a', pos: [x as number, 1.2, fz] },
          { kind: 'cyl', args: [0.18, 0.24, 2.4], color: '#a06a3a', pos: [(x as number) + (lean as number) * 2, 3.2, fz], rot: [0, 0, lean as number] },
          ...[0, 1.26, 2.5, 3.8, 5].map((a): Prop => ({ kind: 'cone', args: [0.42, 2.3], color: '#4d9e5f', pos: [fx + Math.cos(a) * 1.3, 4.5, fz + Math.sin(a) * 1.3], rot: [Math.sin(a) * 1.15, 0, Math.cos(a) * 1.15] })),
          { kind: 'sphere', args: [0.24], color: '#7a5230', pos: [fx - 0.3, 4.2, fz] },
          { kind: 'sphere', args: [0.24], color: '#7a5230', pos: [fx + 0.3, 4.15, fz + 0.2] },
        ];
      }),
      // cubierta de madera elevada
      { kind: 'box', args: [15, 0.45, 10], color: '#c99a62', pos: [2, 0.22, -2] },
      ...[3, 0, -3, -6].map((z): Prop => ({ kind: 'box', args: [15, 0.06, 0.16], color: '#a8794f', pos: [2, 0.46, z] })),
      // barandilla con travesaños en X
      ...[-5, -2, 1, 4, 7].flatMap((x): Prop[] => [
        { kind: 'box', args: [0.22, 1.7, 0.22], color: '#b07a45', pos: [x, 1.3, 2.9] },
        { kind: 'box', args: [0.16, 1.6, 0.16], color: '#b07a45', pos: [x + 0.9, 1.3, 2.9], rot: [0, 0, 0.62] },
      ]),
      { kind: 'box', args: [13, 0.2, 0.25], color: '#b07a45', pos: [1, 2.15, 2.9] },
      // peldaños de bajada
      ...[0, 1, 2].map((i): Prop => ({ kind: 'box', args: [4.4, 0.22, 1.1], color: '#b07a45', pos: [2, 0.34 - i * 0.22, 3.6 + i * 1.1] })),
      // CABAÑA con techo de palapa
      { kind: 'box', args: [8, 3.4, 5.4], color: '#b07a45', pos: [3.5, 2.15, -3.6] },
      { kind: 'cone', args: [6.4, 2], color: '#d8b56a', pos: [3.5, 4.8, -3.6], rot: [0, 0.4, 0] },
      { kind: 'cone', args: [4.4, 1.4], color: '#c9a45a', pos: [3.5, 5.6, -3.6], rot: [0, 0.4, 0] },
      { kind: 'plane', args: [1.7, 2.6], color: '#5a3a2c', pos: [1.4, 1.9, -0.88], trans: false },
      { kind: 'plane', args: [2.4, 1.7], color: '#ffe9c4', pos: [5.6, 2.2, -0.88], trans: false },
      { kind: 'plane', args: [1.2, 1.4], color: '#ffe9c4', pos: [-0.2, 2.4, -0.88], trans: false },
      { kind: 'sphere', args: [0.18], color: '#ffd45e', pos: [7.55, 2.9, -1.5] },
      { kind: 'sphere', args: [0.18], color: '#ffd45e', pos: [-0.45, 2.9, -1.5] },
      // barra coco (comer) en la cubierta
      { kind: 'box', args: [3, 1.1, 1.1], color: '#8a5a2c', pos: [8.6, 1, -0.5] },
      { kind: 'cyl', args: [0.28, 0.28, 0.55], color: '#7a5230', pos: [8.6, 1.72, -0.5] },
      { kind: 'cyl', args: [0.28, 0.28, 0.55], color: '#7a5230', pos: [9.4, 1.72, -0.5] },
      { kind: 'box', args: [0.1, 0.7, 0.1], color: '#ff6b8a', pos: [9.4, 2.3, -0.5], rot: [0, 0, 0.4] },
      // SOMBRILLA azul y blanca + tumbonas rojas
      { kind: 'cyl', args: [0.1, 0.1, 2.8], color: '#b5793f', pos: [-8.5, 1.6, 4] },
      { kind: 'cone', args: [2.6, 1.1], color: '#4a90d8', pos: [-8.5, 3.2, 4] },
      { kind: 'cone', args: [1.7, 0.72], color: '#fff', pos: [-8.5, 3.66, 4] },
      ...[[-9.8, 5.6, 0.5], [-7.4, 5.9, -0.4]].map(([x, z, r]): Prop => ({ kind: 'box', args: [1.1, 0.4, 2.5], color: '#cc3333', pos: [x as number, 0.55, z as number], rot: [0.12, r as number, 0] })),
      // hoguera con piedras
      { kind: 'cyl', args: [1.3, 1.5, 0.3], color: '#8a8a92', pos: [-4.5, 0.15, 8.5] },
      ...[0, 1.57, 3.14, 4.71].map((a): Prop => ({ kind: 'sphere', args: [0.42], color: '#9a96a5', pos: [-4.5 + Math.cos(a) * 1.5, 0.35, 8.5 + Math.sin(a) * 1.5] })),
      { kind: 'cone', args: [0.6, 1.2], color: '#ff8a3c', pos: [-4.5, 0.95, 8.5] },
      { kind: 'cone', args: [0.35, 0.75], color: '#ffd45e', pos: [-4.5, 1.15, 8.5] },
      // tabla de surf y pelota
      { kind: 'box', args: [0.7, 0.12, 3.4], color: '#ffd45e', pos: [-11.5, 0.2, 2], rot: [0, 0.5, 0.1] },
      { kind: 'sphere', args: [0.45], color: '#ff6b6b', pos: [0.5, 0.45, 7] },
    ],
    stations: [
      { id: 'mar', label: '🏊 ¡Al mar!', x: 1, z: -5.6, need: 'happy', boost: 38, anim: 'dance', msgs: ['🏊 ¡Ploc! Agua fresquita.', '🌊 ¡Surfeas la ola pequeña!', '🐠 ¡Un pez te saluda!'] },
      { id: 'coco', label: '🥥 Cocotero', x: 7.4, z: 0.8, need: 'hunger', boost: 40, anim: 'eat', msgs: ['🥣 Batido de coco recién hecho.', '🍗 ¡Ala de pollo a la playa!', '🍍 Piña asada de la barra.'] },
      { id: 'sombra', label: '🏖️ Reposar', x: -8.5, z: 4.6, need: 'energy', boost: 30, anim: 'sit', msgs: ['🏖️ Brama en la tumbona.', '🌴 La brisa mece las palmeras.', '😎 Siesta a la sombra de la sombrilla.'] },
      { id: 'hoguera', label: '🔥 Hoguera', x: -3, z: 7.8, need: 'happy', boost: 36, anim: 'dance', msgs: ['🔥 ¡Baile alrededor del fuego!', '🎶 Tambores y palmas.', '✨ ¡Chispas de colores al cielo!'] },
    ],
    pets: [
      { id: 'ola', name: 'Ola', color: '#fff', x: 4, z: 6, wander: [[4, 6], [-2, 8], [9, 4], [-9, 1], [2, -3]], msgs: ['🐕 ¡Corre tras las olas!', '🥥 Te trae un coco.', '🏐 ¡Volea la pelota!'] },
      { id: 'sol', name: 'Sol', color: '#e8b25c', x: -10, z: 0, wander: [[-10, 0], [-6, 5], [-11, 6]], msgs: ['🐩 Cava un hoyo enorme.', '💦 Sale sacudiendo arena.'] },
    ],
    water: { z: -7.4 },
    doors: [{ x: 1.4, z: 0.4, r: 1.5, label: 'cabaña' }],
    spawns: [[-1, 6], [5, 6.5], [-5, 3]],
    night: true,
    cam: [13, 10, 19],
    lookAt: [0.5, 1.5, -3],
  },
  {
    id: 'colegio',
    name: 'La Escuela',
    emoji: '🎒',
    sky: '#efe9e2',
    ground: { w: 24, d: 22, color: '#e6c9a0' },
    props: [
      // platea de madera
      { kind: 'box', args: [24, 0.7, 22], color: '#c9a878', pos: [0, -0.36, 0] },
      ...Array.from({ length: 10 }, (_, k): Prop => ({ kind: 'box', args: [24, 0.06, 0.14], color: '#b8956a', pos: [0, 0.035, -10 + k * 2.2] })),
      // dos paredes en L (esquina del aula)
      { kind: 'box', args: [22, 5.6, 0.35], color: '#f4ead8', pos: [0, 2.8, -10.8], twoSided: true },
      { kind: 'box', args: [0.35, 5.6, 20], color: '#efe3cc', pos: [-11, 2.8, -0.8], twoSided: true },
      { kind: 'box', args: [22, 0.55, 0.5], color: '#b5793f', pos: [0, 5.75, -10.8], twoSided: true },
      { kind: 'box', args: [0.5, 5.6, 0.5], color: '#b5793f', pos: [-11, 2.8, -10.8] },
      // PIZARRA VERDE con carteles de colores
      { kind: 'box', args: [5.6, 2.6, 0.18], color: '#3f7d5a', pos: [-6, 3.1, -10.55], trans: false },
      { kind: 'box', args: [5.9, 2.9, 0.12], color: '#8a5a2c', pos: [-6, 3.1, -10.62], trans: false },
      { kind: 'text', args: [30], color: '#f4f4f6', text: 'ABC 123 ✏️', pos: [-6, 3.2, -10.4] },
      // tablón de anuncios y cuadros
      { kind: 'plane', args: [2.2, 1.6], color: '#f5b942', pos: [-0.5, 3.4, -10.55], trans: false },
      { kind: 'plane', args: [1.1, 1.4], color: '#9fd8ff', pos: [1.6, 3.2, -10.55], rot: [0, 0, 0.05], trans: false },
      { kind: 'plane', args: [1.5, 1.2], color: '#8ae08a', pos: [3.4, 3.6, -10.55], rot: [0, 0, -0.04], trans: false },
      { kind: 'plane', args: [1.2, 1.5], color: '#ff8fb1', pos: [5.2, 3.1, -10.55], trans: false },
      // ventanal en la pared izquierda
      { kind: 'plane', args: [4.6, 2.4], color: '#bfe3ff', pos: [-10.8, 3.2, -4], rot: [0, Math.PI / 2, 0], trans: false },
      { kind: 'box', args: [0.16, 2.7, 0.2], color: '#f4f2ee', pos: [-10.75, 3.2, -4], rot: [0, 0, 0] },
      { kind: 'box', args: [0.16, 0.2, 5], color: '#f4f2ee', pos: [-10.75, 3.2, -4] },
      // MUEBLES ROJOS CON LIBROS (pared del fondo)
      ...[-9, -7.4].flatMap((x): Prop[] => [
        { kind: 'box', args: [1.7, 2, 0.9], color: '#c9576b', pos: [x, 1, -9.9] },
        ...[-0.6, 0.5].flatMap((dy): Prop[] =>
          [0.55, 0.25, -0.1, -0.4].map((dx, k): Prop => ({ kind: 'box', args: [0.16, 0.7, 0.6], color: ['#5a8bd8', '#f5b942', '#8ae08a', '#b18cff'][k], pos: [x + dx, 1.1 + dy * 0.6, -9.6] }))),
      ]),
      { kind: 'box', args: [1.5, 2, 0.9], color: '#c9576b', pos: [8.8, 1, -9.9] },
      { kind: 'cyl', args: [0.12, 0.12, 1.2], color: '#5a5a72', pos: [4.4, 2.2, -8] },
      { kind: 'sphere', args: [0.55], color: '#6b9cc8', pos: [4.4, 3.1, -8] },
      { kind: 'box', args: [0.8, 0.12, 0.8], color: '#8a5a2c', pos: [4.4, 1.55, -8] },
      // MESAS DE AULA (4 grupos) con sillas rojas
      ...[[-6.5, -3], [-1, -4.5], [4.5, -3], [1, 2.5]].flatMap(([x, z]): Prop[] => [
        { kind: 'box', args: [2.8, 0.16, 1.6], color: '#f0e6d2', pos: [x, 1, z] },
        { kind: 'box', args: [0.14, 1, 0.14], color: '#8a5a2c', pos: [x - 1.2, 0.5, z - 0.6] },
        { kind: 'box', args: [0.14, 1, 0.14], color: '#8a5a2c', pos: [x + 1.2, 0.5, z - 0.6] },
        { kind: 'box', args: [0.14, 1, 0.14], color: '#8a5a2c', pos: [x - 1.2, 0.5, z + 0.6] },
        { kind: 'box', args: [0.14, 1, 0.14], color: '#8a5a2c', pos: [x + 1.2, 0.5, z + 0.6] },
        ...[-1.9, 1.9].flatMap((dx): Prop[] => [
          { kind: 'box', args: [0.7, 0.5, 0.7], color: '#d8505f', pos: [x + dx, 0.35, z] },
          { kind: 'box', args: [0.7, 0.95, 0.16], color: '#cc4444', pos: [x + dx + (dx > 0 ? 0.27 : -0.27), 0.85, z], rot: [0, 0, dx > 0 ? -0.14 : 0.14] },
        ]),
        { kind: 'box', args: [0.5, 0.36, 0.4], color: ['#f5b942', '#8ae08a', '#6bdcff', '#ff8fb1'][Math.abs(Math.round(x)) % 4], pos: [x, 1.26, z - 0.3] },
      ]),
      // RINCON DE CUENTO: alfombra, cojines y estanteria baja
      { kind: 'cyl', args: [2.6, 2.7, 0.1], color: '#7ec8a0', pos: [-8, 0.07, 4.5] },
      { kind: 'cyl', args: [0.7, 0.75, 0.34], color: '#ffd45e', pos: [-8.8, 0.3, 5] },
      { kind: 'cyl', args: [0.7, 0.75, 0.34], color: '#ff8fb1', pos: [-7.3, 0.3, 4] },
      { kind: 'cyl', args: [0.7, 0.75, 0.34], color: '#6bdcff', pos: [-8.2, 0.3, 3.4] },
      { kind: 'box', args: [2.8, 1.4, 0.8], color: '#c9576b', pos: [-9.6, 0.7, 6.6] },
      ...[-1.1, -0.4, 0.3, 1].map((dx, k): Prop => ({ kind: 'box', args: [0.15, 0.6, 0.5], color: ['#5a8bd8', '#f5b942', '#8ae08a', '#b18cff'][k], pos: [-9.6 + dx, 1.35, 6.6] })),
      // planta grande del salon (como la referencia)
      { kind: 'cyl', args: [0.5, 0.42, 0.9], color: '#c96a3b', pos: [-2.5, 0.45, 6.5] },
      { kind: 'sphere', args: [1.1], color: '#4d9e5f', pos: [-2.5, 1.9, 6.5] },
      // RINCON DEL PATIO (esquina derecha): tobogan, arenero, cesped
      { kind: 'box', args: [8, 0.1, 9], color: '#8fd47f', pos: [7.5, 0.07, 5.5] },
      { kind: 'box', args: [1.6, 1.6, 1.6], color: '#5a8bd8', pos: [9.5, 0.85, 7.5] },
      { kind: 'box', args: [1.1, 0.2, 3.6], color: '#ffd45e', pos: [8.2, 1, 6], rot: [0.55, 0, 0] },
      { kind: 'cyl', args: [1.4, 1.5, 0.4], color: '#d8505f', pos: [5.8, 0.22, 3.8] },
      { kind: 'cyl', args: [1.15, 1.15, 0.2], color: '#f4e2b8', pos: [5.8, 0.35, 3.8] },
      { kind: 'cyl', args: [0.24, 0.3, 1.6], color: '#8a5a2c', pos: [10.8, 0.85, 2.8] },
      { kind: 'sphere', args: [1.05], color: '#57a860', pos: [10.8, 2.4, 2.8] },
      // reloj de pared
      { kind: 'cyl', args: [0.6, 0.6, 0.12], color: '#fffdf6', pos: [2, 4.6, -10.5], rot: [Math.PI / 2, 0, 0] },
      { kind: 'box', args: [0.07, 0.42, 0.06], color: '#3a2f4a', pos: [2, 4.85, -10.38] },
      { kind: 'box', args: [0.34, 0.07, 0.06], color: '#3a2f4a', pos: [2.16, 4.62, -10.38] },
      // cubo de juguetes
      { kind: 'box', args: [1.3, 0.9, 1.3], color: '#b18cff', pos: [6.5, 0.45, -1] },
      ...[0.2, -0.2].map((dx, k): Prop => ({ kind: 'sphere', args: [0.24], color: ['#ff6b6b', '#6bdcff'][k], pos: [6.5 + dx, 1.02, -1] })),
      // CASILLEROS (taquillas) en la pared izquierda
      { kind: 'box', args: [0.9, 4.4, 9], color: '#a8794f', pos: [-10.1, 2.2, 2] },
      ...Array.from({ length: 4 }, (_, r): Prop[] =>
        Array.from({ length: 2 }, (_, c): Prop => ({
          kind: 'plane', args: [3.6, 0.95],
          color: ['#f5b942', '#e8d5a0'][c],
          pos: [-9.62, 0.6 + r * 1.1, 2 - 2.2 + c * 2.2],
          rot: [0, Math.PI / 2, 0],
          trans: false,
        }))).flat(),
      ...Array.from({ length: 4 }, (_, r): Prop[] =>
        Array.from({ length: 2 }, (_, c): Prop => ({
          kind: 'box', args: [0.08, 0.5, 0.06],
          color: '#3a2f4a',
          pos: [-9.6, 0.8 + r * 1.1, 2 - 1.15 + c * 2.2],
        }))).flat(),
      ...[0, 1, 2, 3].map((r): Prop => ({ kind: 'box', args: [0.7, 0.14, 8.6], color: '#8a5a2c', pos: [-10.1, 0.15 + r * 1.1, 2] })),
      // mochilas colgadas y libros en los casilleros
      { kind: 'box', args: [0.5, 1, 0.8], color: '#ff6b8a', pos: [-9.7, 1.1, 0.9] },
      { kind: 'box', args: [0.5, 1, 0.8], color: '#6bdcff', pos: [-9.7, 3.3, 3.1] },
      { kind: 'box', args: [0.16, 0.7, 0.5], color: '#8ae08a', pos: [-9.7, 2.1, 2], rot: [0, 0, 0.1] },
    ],
    stations: [
      { id: 'merienda', label: '🧃 Merienda', x: -1, z: -3, need: 'hunger', boost: 40, anim: 'eat', msgs: ['🥪 ¡Sándwich en tu mesa!', '🍪 Galletas de la hora de la merienda.', '🧃 Zumo de manzana, ¡ñam!'] },
      { id: 'cuento', label: '📚 Cuento', x: -8, z: 4.5, need: 'energy', boost: 26, anim: 'sit', msgs: ['📖 ¡Hora del cuento en la alfombra!', '🦕 La profe imita al dinosaurio.', '✨ ¡El libro tiene luces!' ] },
      { id: 'siesta', label: '😴 Rincón suave', x: -6.8, z: 5.8, need: 'energy', boost: 45, anim: 'sleep', msgs: ['😴 Siesta entre cojines de colores.', '🌙 Dulces sueños en el rincón de cuento.', '⚡ ¡A despertar, clase!'] },
      { id: 'recreo', label: '🕺 Baile', x: 7, z: 5, need: 'happy', boost: 36, anim: 'dance', msgs: ['🕺 ¡Baile en el patio!', '⚽ ¡Patea el balón al cono!', '🎶 La música suena altísimo.'] },
    ],
    bedSpot: { x: -8, z: 4.5, y: 0.5 },
    pets: [],
    spawns: [[-2, 2], [3, 2.5], [7.5, 2]],
    night: true,
    cam: [13, 13, 17],
    lookAt: [0, 1, -2],
  },
  {
    id: 'pelu',
    name: 'Estudio de Estilos',
    emoji: '💇',
    sky: '#efe9e2',
    ground: { w: 26, d: 22, color: '#d8d5ce' },
    props: [
      { kind: 'box', args: [28, 0.9, 24], color: '#d9cfbf', pos: [0, -0.46, 0] },
      // tarima del salón y entrada con mosaico
      { kind: 'box', args: [17, 0.24, 13], color: '#a8794f', pos: [0.5, 0.12, -2] },
      ...Array.from({ length: 5 }, (_, r): Prop[] =>
        Array.from({ length: 5 }, (_, c): Prop => ({
          kind: 'box', args: [0.9, 0.07, 0.9],
          color: (r + c) % 2 ? '#2f2740' : '#f4f4f6',
          pos: [4.6 + c * 0.95, 0.27, 1.6 + r * 0.95],
        }))).flat(),
      // paredes (doble cara para verse desde fuera)
      { kind: 'box', args: [17, 5.4, 0.35], color: '#efe7db', pos: [0.5, 2.8, -8.7], twoSided: true },
      { kind: 'box', args: [0.35, 5.4, 13], color: '#e8ded0', pos: [-8.2, 2.8, -2], twoSided: true },
      // moldura oscura arriba
      { kind: 'box', args: [17, 0.5, 0.4], color: '#6a4a38', pos: [0.5, 5.6, -8.7], twoSided: true },
      { kind: 'box', args: [0.4, 5.4, 13], color: '#5a3a2c', pos: [-8.4, 2.8, -2], twoSided: true },
      // espejos con bombillas en la pared izquierda
      ...[-6.2, -3.6, -1].flatMap((z): Prop[] => [
        { kind: 'box', args: [0.12, 2.6, 1.6], color: '#3a2f4a', pos: [-7.95, 2.6, z] },
        { kind: 'plane', args: [1.3, 2.2], color: '#cfe8f7', pos: [-7.85, 2.6, z], rot: [0, Math.PI / 2, 0], trans: false },
        ...[1.6, 2.6, 3.6].map((y): Prop => ({ kind: 'sphere', args: [0.12], color: '#ffe9a0', pos: [-7.8, y, z - 0.55] })),
        ...[1.6, 2.6, 3.6].map((y): Prop => ({ kind: 'sphere', args: [0.12], color: '#ffe9a0', pos: [-7.8, y, z + 0.55] })),
      ]),
      // sillones rojos de peluquería frente a los espejos
      ...[-6.2, -3.6, -1].map((z): Prop => ({ kind: 'cyl', args: [0.55, 0.7, 0.4], color: '#8a8a9a', pos: [-6.1, 0.5, z] })),
      ...[-6.2, -3.6, -1].flatMap((z): Prop[] => [
        { kind: 'box', args: [1.1, 0.4, 1.2], color: '#cc3333', pos: [-5.5, 0.95, z] },
        { kind: 'box', args: [0.35, 1.3, 1.2], color: '#cc3333', pos: [-4.95, 1.55, z] },
        { kind: 'box', args: [0.16, 0.5, 1.1], color: '#5a5a72', pos: [-5.5, 1.35, z - 0.7] },
        { kind: 'box', args: [0.16, 0.5, 1.1], color: '#5a5a72', pos: [-5.5, 1.35, z + 0.7] },
      ]),
      // zona de lavado (atrás derecha): camilla + lavabo negro
      { kind: 'box', args: [2.2, 0.6, 1.3], color: '#cc3333', pos: [-3.5, 0.62, -7.1] },
      { kind: 'box', args: [2.2, 1, 0.4], color: '#cc3333', pos: [-4.5, 1.1, -7.1], rot: [0, 0, 0.5] },
      { kind: 'cyl', args: [0.8, 0.9, 0.5], color: '#2f2740', pos: [-2.2, 0.68, -7.1] },
      // recepción con TV (pared del fondo a la derecha)
      { kind: 'box', args: [3.6, 1.2, 1.2], color: '#f4f4f6', pos: [6.2, 0.6, -7.6] },
      { kind: 'box', args: [3.9, 0.18, 1.5], color: '#8a5a2c', pos: [6.2, 1.28, -7.6] },
      { kind: 'plane', args: [2.6, 1.5], color: '#111', pos: [6.2, 3.2, -8.45] },
      { kind: 'plane', args: [2.2, 1.15], color: '#9fd8ff', pos: [6.2, 3.2, -8.4] },
      // estantería de productos (botellas de colores)
      { kind: 'box', args: [0.5, 2.8, 3.4], color: '#fffdf6', pos: [8.2, 1.6, -4] },
      ...[0.9, 1.7, 2.5].flatMap((y): Prop[] =>
        [-1.1, -0.4, 0.3, 1].map((dz, k): Prop => ({ kind: 'cyl', args: [0.14, 0.14, 0.5], color: ['#ff6b8a', '#6bdcff', '#ffd45e', '#8ae08a'][k % 4], pos: [8.0, y, -4 + dz] }))),
      // planta y carrito de toallas
      { kind: 'cone', args: [0.8, 2], color: '#4d9e5f', pos: [1.6, 1.5, -7.8] },
      { kind: 'cyl', args: [0.4, 0.35, 0.8], color: '#c96a3b', pos: [1.6, 0.6, -7.8] },
      { kind: 'box', args: [0.9, 0.9, 0.7], color: '#f4f4f6', pos: [-0.6, 0.7, 3.4] },
      // exterior: banco de madera + hierba + bicicleta + cartel
      ...[0, 1, 2, 3].map((k): Prop => ({ kind: 'box', args: [0.5, 0.16, 2.6], color: '#b5793f', pos: [-10.2, 0.3 + k * 0.22, 3 - k * 0.1] })),
      { kind: 'box', args: [5, 0.5, 2.6], color: '#8fd47f', pos: [-10.3, 0.12, 6.4] },
      ...[-1.6, -0.5, 0.6, 1.7].map((dz): Prop => ({ kind: 'sphere', args: [0.42], color: '#4d9e5f', pos: [-10.3, 0.5, 6.4 + dz] })),
      // bici (dos ruedas + cuadro)
      ...[[-11.3, 0.55, 4.2], [-9.7, 0.55, 4.2]].map(([x, y, z]): Prop => ({ kind: 'torus', args: [0.5, 0.09], color: '#2f2740', pos: [x as number, y as number, z as number] })),
      { kind: 'box', args: [1.6, 0.1, 0.1], color: '#cc3333', pos: [-10.5, 0.95, 4.2], rot: [0, 0, 0.15] },
      { kind: 'box', args: [0.1, 0.7, 0.1], color: '#cc3333', pos: [-9.8, 1.2, 4.2] },
      { kind: 'box', args: [0.5, 0.1, 0.1], color: '#2f2740', pos: [-9.6, 1.52, 4.2] },
      // cartel tipo pizarra en A
      { kind: 'box', args: [1.4, 1.9, 0.12], color: '#3a2f4a', pos: [8.8, 0.95, 3.4], rot: [0.12, -0.4, 0] },
      { kind: 'text', args: [34], color: '#f4f4f6', text: '✂️ Abierto', pos: [8.7, 1.5, 3.7] },
    ],
    stations: [
      { id: 'corte', label: '💇 Cortar', x: -4.2, z: -3.6, need: 'happy', boost: 30, anim: 'sit', msgs: ['💇 ¡Chas chas! Melena nueva.', '✂️ Un flequillo de revista.', '🪮 ¡Qué pelo más suave!'] },
      { id: 'lavado', label: '🫧 Lavar', x: -3, z: -5.6, need: 'energy', boost: 24, anim: 'sit', msgs: ['🫧 Mucha espuma y cosquillas.', '💆 Masaje capilar relajante.', '🌸 Hueles a fresas todo el día.'] },
      { id: 'tinte', label: '🎨 Tinte', x: -4.2, z: -0.6, need: 'happy', boost: 34, anim: 'sit', msgs: ['🌈 ¡Mechas arcoíris!', '💜 Morado mágico, ¡genial!', '🩵 Azul cielo, qué frescura.'] },
      { id: 'pose', label: '🕺 Posa', x: 2.4, z: 3.4, need: 'happy', boost: 30, anim: 'dance', msgs: ['📸 ¡Pose de portada en el mosaico!', '✨ El look quedó perfecto.', '💃 Pasarela por el salón.'] },
    ],
    pets: [
      { id: 'copito', name: 'Copito', color: '#fff', x: 4, z: -2, wander: [[4, -2], [6, 1], [1, 2], [7, -5]], msgs: ['🐩 ¡Copito sale peinado con lazo!', '🎀 Le ponen una escarapola rosa.', '🐾 Pide galleta en recepción.'] },
    ],
    spawns: [[1, 4], [4, 5], [-2, 4]],
    night: true,
    cam: [13, 13, 18],
    lookAt: [0, 1, -2],
  },
  {
    id: 'centro',
    name: 'Centro Comercial',
    emoji: '🛍️',
    sky: '#efe9e2',
    ground: { w: 32, d: 26, color: '#e8e6e2' },
    props: [
      { kind: 'box', args: [34, 0.9, 28], color: '#d9cfbf', pos: [0, -0.46, 0] },
      // planta baja comercial: dos hileras de tiendas con cristal
      ...[-1, 1].flatMap((side): Prop[] => [
        { kind: 'box', args: [14, 4.2, 1.2], color: '#f4f2ee', pos: [side * 8.5, 2.1, -11], twoSided: true },
        ...[-5, -2.5, 0, 2.5].map((dx): Prop => ({ kind: 'plane', args: [2.1, 2.9], color: '#8fb8d8', pos: [side * 8.5 + dx, 2.2, -10.35], trans: false })),
        ...[-5, -2.5, 0, 2.5].map((dx, k): Prop => ({ kind: 'box', args: [0.6, 1.6, 0.4], color: ['#ff6b8a', '#ffd45e', '#8ae08a', '#6bdcff'][k], pos: [side * 8.5 + dx, 1.4, -10.5] })),
        { kind: 'box', args: [14, 0.5, 1.5], color: '#dcd8d0', pos: [side * 8.5, 4.45, -11] },
      ]),
      // TERRAZA curva superior con barandilla
      { kind: 'box', args: [26, 0.7, 7.5], color: '#f0eee9', pos: [0, 4.8, -8] },
      ...[-10, -6, -2, 2, 6, 10].map((x): Prop => ({ kind: 'box', args: [4.2, 1.1, 0.25], color: '#cfd6e0', pos: [x, 5.7, -4.3] })),
      { kind: 'cyl', args: [0.13, 0.13, 1.3], color: '#9a96a5', pos: [-12.9, 5.7, -4.3] },
      { kind: 'cyl', args: [0.13, 0.13, 1.3], color: '#9a96a5', pos: [12.9, 5.7, -4.3] },
      { kind: 'box', args: [26, 0.18, 0.3], color: '#9a96a5', pos: [0, 6.35, -4.3] },
      // rincon chill de la terraza superior
      { kind: 'cyl', args: [0.7, 0.85, 0.6], color: '#ff8fb1', pos: [-8, 5.5, -7.5] },
      { kind: 'cyl', args: [0.7, 0.85, 0.6], color: '#6bdcff', pos: [8.5, 5.5, -8] },
      { kind: 'cyl', args: [0.6, 0.65, 0.5], color: '#a8794f', pos: [0, 5.45, -8.5] },
      { kind: 'sphere', args: [0.8], color: '#4d9e5f', pos: [0, 6.3, -8.5] },
      // columnas que sostienen la terraza
      ...[-9, -3, 3, 9].map((x): Prop => ({ kind: 'cyl', args: [0.35, 0.4, 4.6], color: '#e4e0d8', pos: [x, 2.3, -4.3] })),
      // ESCALERAS MECÁNICAS GEMELAS
      { kind: 'box', args: [2.3, 0.5, 12.6], color: '#c8ccd4', pos: [-2.4, 2.65, -0.9], rot: [0.365, 0, 0] },
      { kind: 'box', args: [2.3, 0.5, 12.6], color: '#c8ccd4', pos: [2.4, 2.65, -0.9], rot: [0.365, 0, 0] },
      ...[0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap((t): Prop[] => [
        { kind: 'box', args: [2.1, 0.12, 0.5], color: '#f4f4f6', pos: [-2.4, 0.65 + t * 0.47, 4.2 - t * 1.05] },
        { kind: 'box', args: [2.1, 0.12, 0.5], color: '#f4f4f6', pos: [2.4, 0.65 + t * 0.47, 4.2 - t * 1.05] },
      ]),
      ...[-1.1, 1.1].flatMap((dx): Prop[] => [
        { kind: 'box', args: [0.16, 0.9, 12.6], color: '#7a8896', pos: [-2.4 + dx, 3.3, -0.9], rot: [0.365, 0, 0] },
        { kind: 'box', args: [0.16, 0.9, 12.6], color: '#7a8896', pos: [2.4 + dx, 3.3, -0.9], rot: [0.365, 0, 0] },
      ]),
      // dosel escultórico central
      { kind: 'cyl', args: [0.22, 0.3, 6.4], color: '#e0dcd4', pos: [0, 3.2, 8.8] },
      { kind: 'cone', args: [4.2, 1.1], color: '#f4f2ee', pos: [0, 6.8, 8.6], rot: [-0.16, 0, 0] },
      { kind: 'torus', args: [3.4, 0.12], color: '#c9c5bd', pos: [0, 6.4, 8.7], rot: [-Math.PI / 2 - 0.16, 0, 0] },
      // PRADERAS con árboles (islas verdes redondeadas)
      ...[[8.5, 2], [-9, 3.5], [0, 10.5]].flatMap(([x, z]): Prop[] => [
        { kind: 'cyl', args: [3, 3.1, 0.24], color: '#dfe2dc', pos: [x, 0.1, z] },
        { kind: 'cyl', args: [2.6, 2.6, 0.3], color: '#7ec86f', pos: [x, 0.16, z] },
        { kind: 'cyl', args: [0.24, 0.3, 1.9], color: '#a06a3a', pos: [x, 1.2, z] },
        { kind: 'sphere', args: [1.35], color: '#57a860', pos: [x, 3.0, z] },
        ...[0, 1.57, 3.14, 4.71].map((a): Prop => ({ kind: 'sphere', args: [0.5], color: '#4d9e5f', pos: [x + Math.cos(a) * 1.7, 0.7, z + Math.sin(a) * 1.7] })),
      ]),
      // kiosko heladería
      { kind: 'box', args: [2.8, 1.7, 1.8], color: '#fffdf6', pos: [-6, 0.85, 6.5] },
      { kind: 'cone', args: [2.4, 1], color: '#ff8fb1', pos: [-6, 2.3, 6.5] },
      { kind: 'torus', args: [2.35, 0.09], color: '#fff', pos: [-6, 2.05, 6.5], rot: [Math.PI / 2, 0, 0] },
      // banco arcoíris y tótem del cartel
      ...[0, 1, 2, 3, 4].map((k): Prop => ({ kind: 'box', args: [0.62, 0.42, 1.6], color: ['#ff5c5c', '#f5b942', '#8ae08a', '#6bdcff', '#b18cff'][k], pos: [9.4, 0.5, 6.6 - k * 0.62] })),
      { kind: 'box', args: [0.9, 3.6, 0.5], color: '#4aa8e0', pos: [12.4, 1.8, 8], rot: [0, -0.25, 0] },
      // jardineras blancas ovaladas
      ...[[-12.5, 6], [12, -1]].flatMap(([x, z]): Prop[] => [
        { kind: 'cyl', args: [1.5, 1.8, 0.7], color: '#f4f2ee', pos: [x, 0.35, z] },
        { kind: 'cone', args: [0.9, 2.2], color: '#57a860', pos: [x, 1.9, z] },
      ]),
    ],
    stations: [
      { id: 'helado', label: '🍦 Heladería', x: -6, z: 5, need: 'hunger', boost: 40, anim: 'eat', msgs: ['🍦 ¡Cucurucho triple!', '🍨 Copa de helado con chispas.', '🥤 Batido fresquito de fresa.'] },
      { id: 'tienda', label: '👗 Probarse', x: -8.5, z: -8.4, need: 'happy', boost: 30, anim: 'sit', msgs: ['👗 ¡Te ves genial!', '🧥 La chaqueta elegida es tuya.', '👜 El bolso hace juego todo.'] },
      { id: 'foto', label: '📸 Foto', x: 0, z: 3.6, need: 'happy', boost: 34, anim: 'dance', msgs: ['📸 ¡Foto stylish en las escaleras!', '🕺 Bailas bajando el primer peldaño.', '✨ Eres la estrella del centro.'] },
      { id: 'jardin', label: '🌳 Descanso', x: 8.5, z: 4.2, need: 'energy', boost: 24, anim: 'sit', msgs: ['🌳 Merienda bajo el árbol.', '🐦 Los pájaros del jardín cantan.', '☕ Cafecito en la pradera.'] },
    ],
    pets: [
      { id: 'copo', name: 'Copo', color: '#fff', x: 0, z: 7, wander: [[0, 7], [-8, 5], [8, 5], [0, 11], [-3, 1]], msgs: ['🐩 Pasea por el centro como una modelo.', '🎀 Lazo nuevo, cortesía de la pelu.', '🍦 Lame una gota de helado.'] },
    ],
    floors: [
      { y: 0, minX: -14, maxX: 14, minZ: -6, maxZ: 12 },
      { y: 5.15, minX: -12.4, maxX: 12.4, minZ: -11, maxZ: -4.6 },
    ],
    lifts: [
      { id: 'esc1', label: '🛗 Subir', from: 0, to: 1, base: [-2.4, 4.6], dest: [-3.5, -7.5], yFrom: 0, yTo: 5.15, msgs: ['🛗 ¡Primera planta!'] },
      { id: 'esc2', label: '🛗 Bajar', from: 1, to: 0, base: [4.5, -7.5], dest: [2.4, 4.6], yFrom: 5.15, yTo: 0, msgs: ['🛗 ¡A la planta baja!'] },
    ],
    spawns: [[-3, 8], [3, 8], [0, 12]],
    night: true,
    cam: [16, 14, 22],
    lookAt: [0, 2.5, -2],
  },
  {
    id: 'hospital',
    name: 'Hospital',
    emoji: '🏥',
    sky: '#efe9e2',
    ground: { w: 30, d: 24, color: '#d9d9de' },
    props: [
      // platea y banqueta
      { kind: 'box', args: [30, 0.7, 24], color: '#b9b8c4', pos: [0, -0.36, 0] },
      // fachada trasera con cristaleras y letrero luminoso
      { kind: 'box', args: [30, 5.4, 0.5], color: '#e8e4da', pos: [0, 2.7, -11.6] },
      ...[-11, -7, 5, 9.5].map((x): Prop => ({ kind: 'plane', args: [3.4, 3.8], color: '#6b9cc8', pos: [x, 2.9, -11.3] })),
      { kind: 'text', args: [60], color: '#ffd45e', text: 'HOSPITAL', pos: [0, 6.2, -9.5] },
      { kind: 'box', args: [0.7, 0.7, 0.15], color: '#ff5c5c', pos: [-13.6, 5.9, -11.3] },
      { kind: 'box', args: [0.28, 1.3, 0.15], color: '#ff5c5c', pos: [-13.6, 5.9, -11.28] },
      { kind: 'box', args: [1.3, 0.28, 0.15], color: '#ff5c5c', pos: [-13.6, 5.9, -11.28] },
      // RECEPCIÓN (izquierda delante)
      { kind: 'box', args: [4.6, 1.2, 1.3], color: '#5a8bd8', pos: [-9.5, 0.6, -1] },
      { kind: 'box', args: [4.9, 0.18, 1.6], color: '#f4f4f6', pos: [-9.5, 1.28, -1] },
      { kind: 'box', args: [1.1, 0.5, 1.1], color: '#8a8a9a', pos: [-9.5, 0.25, -2.3] },
      ...wallSeg(9, 0.3, -8, -4.4, 2.6),
      ...wallSeg(0.3, 7, -12.6, -8, 2.6),
      // SALA DE ESPERA (sofás y plantas) centro-izquierda delante
      { kind: 'cyl', args: [2.4, 2.4, 0.06], color: '#cfd6e8', pos: [-6, 0.04, 4] },
      ...[-7.6, -4.4].map((x): Prop => ({ kind: 'box', args: [1.8, 0.8, 1.1], color: '#5a5a72', pos: [x, 0.4, 2.6] })),
      ...[-7.6, -4.4].map((x): Prop => ({ kind: 'box', args: [1.8, 1, 0.3], color: '#6a6a86', pos: [x, 0.9, 2.15] })),
      { kind: 'cyl', args: [0.7, 0.7, 0.1], color: '#fff', pos: [-6, 0.55, 4.6] },
      { kind: 'cyl', args: [0.16, 0.16, 0.5], color: '#8a8a9a', pos: [-6, 0.28, 4.6] },
      // CAFETERIA (izquierda atras) — mostrador snacks
      ...wallSeg(0.3, 6, -5.6, -8, 2.6),
      { kind: 'box', args: [3.6, 1, 1.1], color: '#ff8a5c', pos: [-9.4, 0.5, -8.6] },
      { kind: 'box', args: [3.8, 0.16, 1.4], color: '#fffdf6', pos: [-9.4, 1.06, -8.6] },
      ...[-10.4, -9.4, -8.4].map((x, i): Prop => ({ kind: 'cyl', args: [0.26, 0.26, 0.5], color: ['#ffd45e', '#ff6b8a', '#8ae08a'][i], pos: [x, 1.4, -8.6] })),
      // QUIROFANO (centro atras, suelo verde)
      { kind: 'cyl', args: [3, 3, 0.05], color: '#bfe3d2', pos: [0, 0.04, -7.5] },
      ...wallSeg(7.5, 0.3, 0.5, -10, 2.8),
      ...wallSeg(0.3, 5, -3.4, -7.6, 2.8),
      ...wallSeg(0.3, 5, 4.6, -7.6, 2.8),
      { kind: 'box', args: [2.6, 0.7, 1.5], color: '#cfe0ea', pos: [0.4, 1, -7.5] },
      { kind: 'box', args: [2.2, 0.2, 1.2], color: '#fff', pos: [0.4, 1.45, -7.5] },
      { kind: 'cyl', args: [0.7, 0.9, 0.35], color: '#e8e8ee', pos: [0.4, 3.6, -7.5] },
      { kind: 'cyl', args: [0.09, 0.09, 1.6], color: '#5a5a72', pos: [0.4, 2.6, -7.5] },
      // HABITACIONES DE PACIENTES (columna derecha, 3 cuartos con cama)
      ...wallSeg(7.4, 0.3, 8.4, -1.5, 2.6),
      ...wallSeg(0.3, 18.5, 5.2, -2, 2.6),
      ...[-9, -5.2, -1.5].map((z): Prop => ({ kind: 'box', args: [7.4, 0.3, 0.3], color: '#f4f4f6', pos: [8.8, 1.3, z], rot: [0, 0, 0] })),
      ...wallSeg(7.4, 0.3, 8.8, -5.2, 2.6),
      ...wallSeg(7.4, 0.3, 8.8, -1.5, 2.6),
      ...bedAt(7.2, -9, '#5a8bd8'),
      ...bedAt(7.2, -3.4, '#b8323c'),
      ...bedAt(11.4, -3.4, '#5fb86b'),
      ...[[-4.6, '#ffd45e'], [-0.9, '#ffd45e']].flatMap(([z, c]): Prop[] => [
        { kind: 'box', args: [0.8, 0.6, 0.8], color: '#8a5a2c', pos: [10.8, 0.3, z as number] },
        { kind: 'cyl', args: [0.28, 0.24, 0.8], color: c as string, pos: [10.8, 1, z as number] },
      ]),
      // FARMACIA (esquina derecha delante) estanterias con botes
      { kind: 'box', args: [2.4, 2.8, 0.7], color: '#fff', pos: [11.5, 1.4, 4.5] },
      ...[0.8, 1.6, 2.4].flatMap((y): Prop[] =>
        [-0.7, 0, 0.7].map((dx): Prop => ({ kind: 'cyl', args: [0.2, 0.2, 0.4], color: ['#ff6b8a', '#6bdcff', '#ffd45e'][Math.abs(dx * 3) | 0], pos: [11.5 + dx, y, 4.15] }))),
      // JARDIN DE REHABILITACION (delante derecha)
      { kind: 'cyl', args: [3, 3, 0.06], color: '#9fd48a', pos: [6, 0.04, 7] },
      ...[[4.4, 6], [7.6, 6.4], [6.2, 8.6]].flatMap(([x, z]): Prop[] => [
        { kind: 'cyl', args: [0.3, 0.35, 1.8], color: '#a06a3a', pos: [x, 0.9, z] },
        { kind: 'sphere', args: [1.1], color: '#5fb86b', pos: [x, 2.5, z] },
      ]),
      // CRISTALES de la sala de espera (muro acristalado delante izquierda)
      ...wallSeg(12, 0.2, -7, 9.5, 3.4),
      { kind: 'plane', args: [12, 3], color: '#9fd8ff', pos: [-7, 1.7, 9.6] },
      // DELANTE: calzada con paso de peatones y ambulancia aparcada
      { kind: 'box', args: [30, 0.08, 3.4], color: '#5a5a72', pos: [0, 0.05, 11.4] },
      ...[-12, -8, -4, 0, 4, 8, 12].map((x): Prop => ({ kind: 'box', args: [1.6, 0.1, 0.25], color: '#fff', pos: [x, 0.1, 11.4] })),
      ...[-1.2, -0.4, 0.4, 1.2].map((x): Prop => ({ kind: 'box', args: [0.5, 0.1, 3.2], color: '#f4f4f6', pos: [x, 0.1, 11.4] })),
      // ambulancia
      { kind: 'box', args: [4.6, 2.1, 2.3], color: '#fff', pos: [-5.5, 1.5, 11.6], tag: 'ambulance' },
      { kind: 'box', args: [2, 1.4, 2.1], color: '#e8e8ee', pos: [-8, 1.15, 11.6], tag: 'ambulance' },
      { kind: 'box', args: [4.7, 0.5, 0.14], color: '#ff5c5c', pos: [-5.5, 1.5, 10.42], tag: 'ambulance' },
      { kind: 'box', args: [0.9, 0.28, 0.12], color: '#ff5c5c', pos: [-5.5, 1.9, 10.4], tag: 'ambulance' },
      { kind: 'box', args: [0.28, 0.9, 0.12], color: '#ff5c5c', pos: [-5.5, 1.9, 10.4] },
      { kind: 'box', args: [1.1, 0.3, 0.5], color: '#4aa8e0', pos: [-7.6, 2.15, 11.6], tag: 'ambulance' },
      ...[-7, -4.4].flatMap((x): Prop[] => [
        { kind: 'cyl', args: [0.55, 0.55, 0.35], color: '#2f2740', pos: [x, 0.55, 10.4], rot: [Math.PI / 2, 0, 0], tag: 'ambulance' },
        { kind: 'cyl', args: [0.55, 0.55, 0.35], color: '#2f2740', pos: [x, 0.55, 12.8], rot: [Math.PI / 2, 0, 0], tag: 'ambulance' },
      ]),
      // arbolitos voxel en la acera
      ...[-11, -3.5, 3.5, 11].flatMap((x): Prop[] => [
        { kind: 'cyl', args: [0.22, 0.26, 1.1], color: '#a06a3a', pos: [x, 0.6, 9.6] },
        { kind: 'sphere', args: [0.75], color: '#5fb86b', pos: [x, 1.7, 9.6] },
      ]),
      // camilla exterior (cama para la accion de dormir) la del jardin
      { kind: 'box', args: [2.6, 0.75, 1.3], color: '#8fd0a0', pos: [6, 0.75, 7] },
      { kind: 'box', args: [2.2, 0.2, 1.05], color: '#fff', pos: [6, 1.2, 7] },
      { kind: 'box', args: [0.7, 0.3, 0.55], color: '#fff', pos: [5.2, 1.42, 7] },
    ],
    stations: [
      { id: 'paciente', label: '😴 Reposo', x: 4.6, z: 5.6, need: 'energy', boost: 45, anim: 'sleep', msgs: ['🛏️ "Descansa, campeón."', '💤 La camilla del jardín está calentita.', '⚡ ¡Súper recuperado!'] },
      { id: 'cafeteria', label: '🍎 Snacks', x: -9.4, z: -7.2, need: 'hunger', boost: 40, anim: 'eat', msgs: ['🍎 ¡Manzana energética!', '🥣 Sopa calientita del chef.', '🍏 "Come fruta y correrás más."'] },
      { id: 'espera', label: '🧸 Esperar', x: -6, z: 3.6, need: 'energy', boost: 20, anim: 'sit', msgs: ['🪑 Te tocan turno rapidísimo.', '📖 hojeas revistas de robots.', '🧩 Pasas el rato con un puzle.'] },
      { id: 'rehab', label: '🕺 Moverse', x: 6, z: 8.6, need: 'happy', boost: 36, anim: 'dance', msgs: ['🕺 ¡Los estiramientos son baile!', '✨ La terapeuta aplaude tu ritmo.', '💪 ¡Saltos de recuperación!'] },
    ],
    bedSpot: { x: 6, z: 7, y: 1.2 },
    pets: [
      { id: 'duna', name: 'Duna', color: '#8a8a9a', x: -2, z: 4, wander: [[-4, 6], [2, 2], [-8, 3], [6, 5], [-2, -3]], msgs: ['🐈 La gata del hospital ronronea.', '🧶 Hace bolas con las vendas felices.', '😺 "Ronrrón: alta médica."'] },
    ],
    npcs: [
      { name: 'Enf. Ana', parts: { skin: 'claro', hair: 'castano', eyes: 'feliz', mouth: 'sonrisa', clothes: 'camiseta', accessory: 'gorroenf' }, x: -2, z: 3, wander: [[-3, 3], [3, 2], [-6, 5], [1, -3]], msgs: ['👩‍⚕️ "¿Cómo te sientes hoy?"', '💊 "Esta vitamina sabe a fresa."', '🌡️ "¡Estás perfecto, a jugar!"'] },
      { name: 'Enf. Berta', parts: { skin: 'oscura', hair: 'negro', eyes: 'normal', mouth: 'sonrisa', clothes: 'camiseta', accessory: 'gorroenf' }, x: 7.4, z: -3, wander: [[7.4, -3], [7.4, -1], [10, -2], [5, -3]], msgs: ['🩹 "Unita en la rodilla y a correr."', '🧸 "¿Quieres un osito de valiente?"', '🍎 "Fruta para crecer fuerte."'] },
      { name: 'Dr. Nico', parts: { skin: 'moreno', hair: 'morado', eyes: 'normal', mouth: 'sonrisa', clothes: 'chaqueta', accessory: 'gafas' }, x: 0, z: 5, wander: [[0, 5], [-4, 6], [4, 4], [6, 2]], msgs: ['👨‍⚕️ "El deporte es la mejor medicina."', '⚽ "¡Alta médica para jugar!"', '🎈 "Aquí solo hay premios y aplausos."'] },
    ],
    vehicles: [
      { id: 'ambu', label: '🚑 ¡A bordo!', x: -8.4, z: 9.6, tag: 'ambulance', dx: 13, dz: 0, msgs: ['🚑 ¡Bip bip! Te dejó en la puerta norte.', '🏥 "Prueba superada: ¡a jugar!"'] },
    ],
    spawns: [[-2, 6], [2, 6.5], [-6, 7]],
    night: true,
    cam: [16, 15, 22],
    lookAt: [0, 1, -2],
  },
  {
    id: 'mascotas',
    name: 'Parque de Mascotas',
    emoji: '🐶',
    sky: '#efe9e2',
    ground: { w: 24, d: 22, color: '#8fd4b0' },
    props: [
      // base tipo diorama elevado
      { kind: 'box', args: [26, 1.6, 24], color: '#4aa890', pos: [0, -0.85, 0] },
      // caminos de arena con huellas
      { kind: 'box', args: [3.6, 0.08, 17], color: '#ecd9a8', pos: [-1, 0.05, -1.5] },
      { kind: 'box', args: [17, 0.08, 3.4], color: '#ecd9a8', pos: [1, 0.05, 1.5] },
      ...[[-1, -5], [-1, 0], [-1, 5], [4, 1.5], [8, 1.5]].flatMap(([x, z]): Prop[] => [
        { kind: 'cyl', args: [0.4, 0.4, 0.05], color: '#d9c08a', pos: [x, 0.1, z] },
        { kind: 'sphere', args: [0.14], color: '#d9c08a', pos: [x - 0.4, 0.14, z - 0.3] },
        { kind: 'sphere', args: [0.14], color: '#d9c08a', pos: [x + 0.4, 0.14, z - 0.3] },
      ]),
      // COBERTIZO grande atrás
      { kind: 'box', args: [5.4, 3.2, 4.2], color: '#c9915a', pos: [-4, 1.6, -8] },
      { kind: 'box', args: [3.4, 0.2, 4.6], color: '#7a8896', pos: [-5.1, 3.5, -8], rot: [0, 0, 0.42] },
      { kind: 'box', args: [3.4, 0.2, 4.6], color: '#7a8896', pos: [-2.9, 3.5, -8], rot: [0, 0, -0.42] },
      { kind: 'plane', args: [1.6, 2.4], color: '#5a3a2c', pos: [-4, 1.2, -5.87], trans: false },
      { kind: 'box', args: [2.2, 0.16, 1.6], color: '#b5793f', pos: [-4, 0.5, -4.9], rot: [0.3, 0, 0] },
      // RECINTO DE AGILIDAD con malla
      { kind: 'plane', args: [8, 2.6], color: '#cfe8e0', pos: [-8.6, 1.3, 0.5], rot: [0, Math.PI / 2, 0] },
      { kind: 'plane', args: [8, 2.6], color: '#cfe8e0', pos: [-0.9, 1.3, 0.5], rot: [0, Math.PI / 2, 0] },
      { kind: 'plane', args: [7.7, 2.6], color: '#cfe8e0', pos: [-4.8, 1.3, -3.3] },
      { kind: 'plane', args: [7.7, 2.6], color: '#cfe8e0', pos: [-4.8, 1.3, 4.3] },
      ...[-8.6, -4.8, -0.9].flatMap((x): Prop[] => [-3.3, 0.5, 4.3].map((z): Prop => ({ kind: 'box', args: [0.24, 2.9, 0.24], color: '#b5793f', pos: [x, 1.45, z] }))),
      { kind: 'box', args: [3.4, 0.7, 2.6], color: '#c99a62', pos: [-6.4, 0.35, 2.6] },
      { kind: 'box', args: [3.4, 0.16, 2.6], color: '#b5793f', pos: [-6.4, 0.78, 2.6] },
      ...[0, 1, 2, 3].map((k): Prop => ({ kind: 'box', args: [1.6, 0.14, 0.5], color: '#a8794f', pos: [-4.2, 0.6 - k * 0.16, 2.6 - k * 0.62] })),
      { kind: 'cyl', args: [0.34, 0.34, 0.5], color: '#6bdcff', pos: [-7.4, 0.9, 0.2] },
      { kind: 'cyl', args: [0.34, 0.34, 0.5], color: '#ff8a5c', pos: [-6.5, 0.9, 0.2] },
      // casetas A-frame sobre manta amarilla
      ...[[5.5, 4.5], [-4, 7.5]].flatMap(([x, z]): Prop[] => [
        { kind: 'cyl', args: [2.6, 2.7, 0.14], color: '#f5c445', pos: [x, 0.08, z] },
        { kind: 'box', args: [2.7, 0.2, 2.2], color: '#b8ccd0', pos: [x - 0.55, 1.15, z], rot: [0, 0, 0.6] },
        { kind: 'box', args: [2.7, 0.2, 2.2], color: '#a8bcc2', pos: [x + 0.55, 1.15, z], rot: [0, 0, -0.6] },
        { kind: 'box', args: [2.2, 0.5, 1.8], color: '#8a6a45', pos: [x, 0.25, z] },
        { kind: 'plane', args: [1.1, 1.2], color: '#3a2f4a', pos: [x + 1.2, 0.75, z], trans: false },
        { kind: 'box', args: [1.8, 0.14, 0.9], color: '#b5793f', pos: [x - 1.9, 0.35, z] },
      ]),
      // ZONA ALFOMBRA ROJA con caseta de chapa
      { kind: 'box', args: [7.5, 0.09, 6.5], color: '#d8505f', pos: [7.5, 0.06, -6.5] },
      { kind: 'box', args: [3.6, 2.2, 2.8], color: '#9aa8b5', pos: [8.4, 1.1, -7.6] },
      { kind: 'cyl', args: [1.9, 2.0, 2.6], color: '#c9576b', pos: [8.4, 1.9, -7.6], rot: [0, 0, Math.PI / 2] },
      // valla de palitos
      ...Array.from({ length: 9 }, (_, k): Prop => ({ kind: 'box', args: [0.16, 1.5, 0.16], color: '#c9915a', pos: [4.6 + k * 0.75, 0.75, -3.2] })),
      { kind: 'box', args: [7, 0.14, 0.14], color: '#b5793f', pos: [7.6, 1.15, -3.2] },
      ...Array.from({ length: 7 }, (_, k): Prop => ({ kind: 'box', args: [0.16, 1.5, 0.16], color: '#c9915a', pos: [11.6, 0.75, -9.5 + k * 0.75] })),
      // cojines, juguetes, árboles
      { kind: 'cyl', args: [0.8, 0.85, 0.3], color: '#ff8fb1', pos: [3, 0.2, -1.5] },
      { kind: 'cyl', args: [0.7, 0.75, 0.3], color: '#6bdcff', pos: [1.8, 0.2, 4] },
      { kind: 'sphere', args: [0.4], color: '#ff6b6b', pos: [6.5, 0.4, 2.5] },
      { kind: 'cyl', args: [0.2, 0.24, 1.4], color: '#8a5a2c', pos: [10.5, 0.7, 4.5] },
      { kind: 'sphere', args: [1.15], color: '#57a860', pos: [10.5, 2.3, 4.5] },
      { kind: 'cyl', args: [0.18, 0.22, 1.2], color: '#8a5a2c', pos: [-10.5, 0.6, -7.5] },
      { kind: 'sphere', args: [0.95], color: '#57a860', pos: [-10.5, 1.9, -7.5] },
    ],
    stations: [
      { id: 'pista', label: '🏃 Agilidad', x: -4.8, z: 5.8, need: 'happy', boost: 36, anim: 'dance', msgs: ['🏃 ¡Cruzas la rampa volando!', '🏅 ¡Récord de agilidad!', '⏱️ Los jueces aplauden.'] },
      { id: 'premios', label: '🦴 Premios', x: -2.6, z: -6.5, need: 'hunger', boost: 34, anim: 'eat', msgs: ['🦴 ¡Galletas para todos!', '🍖 El cobertizo guarda sacos.', '😋 Sombra hace el truco de sentarse.'] },
      { id: 'siesta', label: '😴 Casetita', x: 4.2, z: 3.2, need: 'energy', boost: 42, anim: 'sleep', msgs: ['😴 Siesta sobre la manta amarilla.', '🌙 Las casetas son acogedoras.', '⚡ ¡Sueño reparador!'] },
      { id: 'pelota', label: '🎾 Pelota', x: 5.5, z: -5, need: 'happy', boost: 34, anim: 'dance', msgs: ['🎾 ¡Partido en la alfombra roja!', '🐕 ¡Nube la atrapa en el aire!', '🏆 ¡Campeones del parque!'] },
    ],
    bedSpot: { x: 5.5, z: 4.5, y: 0.4 },
    pets: [
      { id: 'sombra', name: 'Sombra', color: '#2f2740', x: 2, z: -3, wander: [[3, -3], [-2, -7], [7, -6], [0, 2], [6, 4]], msgs: ['🐕 ¡Sombra vuela por el parque!', '🖤 Se rodó por la arena.', '🦴 Trae un palo gigante.'] },
      { id: 'nube', name: 'Nube', color: '#f4f4f6', x: 8, z: -5.5, wander: [[8, -5.5], [6.5, -4], [9.5, -7]], msgs: ['🤍 Nube posa para la foto.', '✨ Brilla más que la alfombra.', '🎾 ¡Quiere la pelota!'] },
      { id: 'perla', name: 'Perla', color: '#e8e0d0', x: -6, z: 1, wander: [[-6, 1], [-7, 3], [-4, -1]], msgs: ['🐩 Perla domina la rampa.', '💨 Sale elegantísima del recinto.'] },
      { id: 'tinta', name: 'Tinta', color: '#3a3a44', x: 0, z: 6, wander: [[0, 6], [4, 7], [-3, 8]], msgs: ['🐶 Tinta pide caricias.', '🐾 Deja huellas por todos lados.'] },
    ],
    spawns: [[1, 6], [4, 8], [-1, 3]],
    night: true,
    cam: [12, 12, 16.5],
    lookAt: [0, 0.8, -1],
  },
  {
    id: 'mansion',
    name: 'La Mansión',
    emoji: '🏛️',
    sky: '#efe9e2',
    ground: { w: 30, d: 24, color: '#eae3d7' },
    props: [
      // platea base y reborde
      { kind: 'box', args: [30, 0.7, 24], color: '#cfcdd8', pos: [0, -0.36, 0] },
      // ---- muros bajos blancos estilo casa de muñecas ----
      // pared trasera y laterales
      ...wallSeg(26, 0.35, 0, -11.5, 3.6),
      ...wallSeg(0.35, 20, -12.8, -1.5, 3.6),
      ...wallSeg(0.35, 20, 12.8, -1.5, 3.6),
      // dormitorios atrás: muros divisorios
      ...wallSeg(7, 0.3, -9.3, -5, 3),
      ...wallSeg(0.3, 6.5, -5.8, -8.2, 3),
      ...wallSeg(6, 0.3, -2.8, -11.5 + 4.8, 3),
      ...wallSeg(0.3, 4.8, 0.2, -9.1, 3),
      // cocina-comedor cerrada al fondo derecha
      ...wallSeg(0.3, 6.5, 5.4, -8.2, 3),
      ...wallSeg(7.2, 0.3, 9, -5, 3),
      // baño mini
      ...wallSeg(3.4, 0.3, 10.9, -1.6, 2.6),
      // ---- dormitorio grande (atrás izquierda) ----
      ...bedAt(-9.4, -8.6, '#2f2740', 0),
      { kind: 'box', args: [1, 0.7, 1], color: '#8a5a2c', pos: [-11.7, 0.35, -6.7] },
      { kind: 'cyl', args: [0.35, 0.3, 1.1], color: '#ffd45e', pos: [-11.7, 1.25, -6.7] },
      { kind: 'box', args: [2.2, 2.2, 0.6], color: '#c98a4b', pos: [-6.6, 1.1, -11] },
      // ---- segunda cama (dormitorio 2) ----
      ...bedAt(-2.9, -9.4, '#3a2f4a', 1),
      // ---- cocina (derecha atrás) ----
      { kind: 'box', args: [6.4, 1, 1.1], color: '#5a3a2c', pos: [9.4, 0.5, -10.8] },
      { kind: 'box', args: [6.2, 0.16, 0.9], color: '#f4f4f6', pos: [9.4, 1.06, -10.8] },
      { kind: 'box', args: [3, 0.9, 1.4], color: '#3f4a63', pos: [8.6, 0.45, -7.6] },
      { kind: 'cyl', args: [0.3, 0.3, 0.66], color: '#ff8a5c', pos: [7.4, 0.33, -6.5] },
      { kind: 'cyl', args: [0.3, 0.3, 0.66], color: '#6bdcff', pos: [8.6, 0.33, -6.5] },
      { kind: 'cyl', args: [0.3, 0.3, 0.66], color: '#ffd45e', pos: [9.8, 0.33, -6.5] },
      { kind: 'sphere', args: [0.28], color: '#ff6b6b', pos: [8.4, 1.05, -7.6] },
      { kind: 'sphere', args: [0.28], color: '#8ae08a', pos: [8.9, 1.05, -7.7] },
      // mesa comedor negra
      { kind: 'box', args: [3.4, 0.16, 1.5], color: '#2f2740', pos: [2.8, 0.92, -7.8] },
      { kind: 'box', args: [0.16, 0.9, 0.16], color: '#5a5a72', pos: [1.5, 0.45, -7.8] },
      { kind: 'box', args: [0.16, 0.9, 0.16], color: '#5a5a72', pos: [4.1, 0.45, -7.8] },
      ...[1.9, 3.7].flatMap((x): Prop[] => [
        { kind: 'box', args: [0.8, 0.5, 0.8], color: '#c9c7d8', pos: [x, 0.25, -6.6] },
        { kind: 'box', args: [0.8, 1, 0.18], color: '#c9c7d8', pos: [x, 0.75, -6.25] },
      ]),
      // ---- baño (derecha media) ----
      { kind: 'cyl', args: [0.9, 0.8, 0.7], color: '#fff', pos: [11.3, 0.35, -0.4] },
      { kind: 'box', args: [0.8, 0.9, 0.6], color: '#fff', pos: [11.9, 0.45, -2.6] },
      { kind: 'cyl', args: [0.28, 0.28, 0.1], color: '#9fd8ff', pos: [11.9, 0.95, -2.6] },
      // ---- salón delante izquierda (alfombra roja del参考) ----
      { kind: 'cyl', args: [2.6, 2.6, 0.06], color: '#b8323c', pos: [-7.5, 0.04, 3.5] },
      { kind: 'box', args: [3.6, 0.85, 1.4], color: '#5a5a72', pos: [-7.5, 0.43, 5.4] },
      { kind: 'box', args: [3.6, 1.1, 0.4], color: '#5a5a72', pos: [-7.5, 0.95, 6.1] },
      { kind: 'box', args: [0.9, 0.5, 0.7], color: '#b8323c', pos: [-8.4, 0.95, 5.2] },
      { kind: 'box', args: [0.9, 0.5, 0.7], color: '#b8323c', pos: [-6.6, 0.95, 5.2] },
      { kind: 'box', args: [1.6, 0.4, 1], color: '#8a5a2c', pos: [-7.5, 0.2, 3.4] },
      { kind: 'box', args: [0.9, 1.7, 0.9], color: '#3f8fbf', pos: [-10.4, 0.45, 3.2], rot: [0, 0.5, 0] },
      { kind: 'plane', args: [2.6, 1.5], color: '#111', pos: [-12.55, 1.9, 1.5], rot: [0, Math.PI / 2, 0] },
      // ---- pista de baile centro (fiesta) ----
      { kind: 'cyl', args: [2.3, 2.3, 0.06], color: '#c9c7e8', pos: [0.5, 0.04, 2.5] },
      // ---- terraza derecha con barandilla curva + tumbonas ----
      ...railingArc(6.5, 4.5, 9, -0.4, 1.6),
      { kind: 'box', args: [1.1, 0.4, 2.4], color: '#5aaed6', pos: [10.6, 0.6, 6], rot: [0, 0.3, 0] },
      { kind: 'box', args: [1.1, 0.4, 2.4], color: '#5aaed6', pos: [8.4, 0.6, 7.4], rot: [0, 0.7, 0] },
      { kind: 'cyl', args: [0.7, 0.7, 0.1], color: '#fff', pos: [9.6, 0.8, 5] },
      // ---- escalera curva del vestibulo (sube al altillo XL) ----
      ...spiralStairs(2.5, -2.6, 9, 0.52),
      { kind: 'box', args: [14, 0.35, 7], color: '#f4f4f6', pos: [1, 4.55, -5.3] },
      ...[-5.9, 1, 7.9].map((x): Prop => ({ kind: 'cyl', args: [0.16, 0.18, 4.4], color: '#d9d5c8', pos: [x, 2.2, -1.9] })),
      ...Array.from({ length: 10 }, (_, k): Prop => ({ kind: 'box', args: [0.12, 0.9, 0.12], color: '#8a8a9a', pos: [-5.5 + k * 1.5, 5.35, -1.95] })),
      { kind: 'box', args: [13.6, 0.14, 0.22], color: '#3a2f4a', pos: [1, 5.85, -1.95] },
      { kind: 'cyl', args: [2.2, 2.2, 0.06], color: '#b06ab0', pos: [1.5, 4.76, -5.6] },
      { kind: 'box', args: [2.8, 0.6, 1.3], color: '#b8323c', pos: [-1, 5.03, -7.6] },
      { kind: 'box', args: [2.8, 0.9, 0.35], color: '#c94f4f', pos: [-1, 5.3, -8.25] },
      { kind: 'cyl', args: [0.6, 0.66, 0.5], color: '#ffd45e', pos: [4.2, 5, -7.6] },
      { kind: 'cyl', args: [0.1, 0.1, 1.6], color: '#5a5a72', pos: [6.8, 5.5, -6.5] },
      { kind: 'cone', args: [0.55, 0.7], color: '#ffe9a0', pos: [6.8, 6.55, -6.5] },
      { kind: 'cyl', args: [0.4, 0.35, 0.6], color: '#c96a3b', pos: [6.9, 5, -2.8] },
      { kind: 'sphere', args: [0.65], color: '#4d9e5f', pos: [6.9, 5.8, -2.8] },
      { kind: 'box', args: [2.6, 1.7, 0.6], color: '#a8794f', pos: [-4.5, 5.58, -8.4] },
      ...[-0.9, 0, 0.9].map((dx, k): Prop => ({ kind: 'box', args: [0.6, 0.5, 0.4], color: ['#5a8bd8', '#8ae08a', '#f5b942'][k], pos: [-4.5 + dx, 5.7, -8.25] })),
      // plantas repartidas
      ...[[-1.2, -5.6], [5.9, -5.9], [-3.4, 1.4], [12, 3.5]].flatMap(([x, z]): Prop[] => [
        { kind: 'cone', args: [0.55, 1.5], color: '#5fb86b', pos: [x, 1.2, z] },
        { kind: 'cyl', args: [0.35, 0.3, 0.7], color: '#c96a3b', pos: [x, 0.35, z] },
      ]),
      // ---- frontones / remates de muro alto tipo fachada ----
      { kind: 'box', args: [7.5, 3.6, 0.35], color: '#f4f4f6', pos: [-9.3, 1.8, -11.5], rot: [0, 0, 0] },
      // entrada: peldaños delanteros
      ...[0, 1, 2].map((i): Prop => ({ kind: 'box', args: [6, 0.3, 1.2], color: '#d9d7e0', pos: [0.5, -0.05 - i * 0.28, 12.4 + i * 1.15] })),
      // ---- barandilla perimetral delantera ----
      ...railingRow(-13, 13, 11.6, 1.1),
      // columnas de la entrada
      ...[-3.2, 4.2].map((x): Prop => ({ kind: 'cyl', args: [0.5, 0.55, 5], color: '#fffdf6', pos: [x, 2.5, 11.4] })),
      { kind: 'box', args: [9.6, 0.7, 1.4], color: '#f7f3e8', pos: [0.5, 5.3, 11.4] },
    ],
    stations: [
      { id: 'cama', label: '😴 Dormir', x: -7.6, z: -7.6, need: 'energy', boost: 45, anim: 'sleep', msgs: ['😴 ¡Cama de mansionario!', '🌙 Sueños con escaleras de caracol.', '⚡ ¡Despiertas como nueva!'] },
      { id: 'cocina', label: '🍕 Cocina', x: 7.6, z: -8.8, need: 'hunger', boost: 40, anim: 'eat', msgs: ['🍕 ¡Cocina de chef!', '🥗 Ensalada del jardín.', '🍰 ¡Hasta hay postre!'] },
      { id: 'sofa', label: '🧸 Sofá', x: -7.5, z: 4, need: 'energy', boost: 22, anim: 'sit', msgs: ['🛋️ El sofá rojo del salón.', '📺 Ponen tu serie favorita.', '🐈 El gato de la mansión ronronea.'] },
      { id: 'fiesta', label: '🕺 Fiesta', x: 0.5, z: 2.5, need: 'happy', boost: 36, anim: 'dance', msgs: ['🕺 ¡Fiesta en la pista!', '✨ ¡Giras como en el musical!', '💃 Los invitados aplauden.'] },
      { id: 'stars', label: '🔭 Cazar estrellas', x: 5.6, z: -6.6, floor: 1, need: 'happy', boost: 40, anim: 'sit', msgs: ['🔭 ¡A por las estrellas!'] },
    ],
    floors: [
      { y: 0, minX: -11.5, maxX: 11.5, minZ: -9.5, maxZ: 9.5 },
      { y: 4.75, minX: -5.6, maxX: 7.6, minZ: -8.4, maxZ: -2.3 },
    ],
    lifts: [
      { id: 'subir', label: '🌀 Al altillo', from: 0, to: 1, base: [-0.4, -2.6], dest: [-3.2, -4.5], yFrom: 0, yTo: 4.75, msgs: ['🌀 ¡Al salón de arriba!'] },
      { id: 'bajar', label: '🌀 Bajar', from: 1, to: 0, base: [3, -3.4], dest: [-1.8, -1.8], yFrom: 4.75, yTo: 0, msgs: ['🌀 De vuelta abajo'] },
    ],
    bedSpot: { x: -9.4, z: -8.6, y: 0.95 },
    pets: [
      { id: 'toby', name: 'Toby', color: '#e8b25c', x: -3, z: 8, wander: [[-8, 8], [4, 6], [10, 3], [-2, -3], [6, -8]], msgs: ['🐶 ¡Guardián de la mansión!', '🦴 Esconde huesos bajo la alfombra roja.', '🐾 Sube la escalera de dos en dos.'] },
      { id: 'coco', name: 'Coco', color: '#fff', x: 9, z: 6, wander: [[9, 6], [5, 8], [11, 8]], msgs: ['🐕 Se echa al sol en la terraza.', '💦 ¡Se mojó en la ducha!]'], },
    ],
    spawns: [[-2, 7], [3, 8], [7, 6]],
    cam: [17, 16, 22],
    lookAt: [0, 1, -2],
  },
];