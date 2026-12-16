// Catalogo de muebles decorables por SECCIONES (estilo salas de ZEPETO).
// Cada articulo es una lista de props relativas al punto de colocacion (x, z).

import type { Prop } from './game3d';

export type DecorSection = 'muebles' | 'comida' | 'baile' | 'tienda' | 'ambiente' | 'medico';

export interface DecorItem {
  id: string
  name: string
  emoji: string
  section: DecorSection
  props: Prop[]
}

export const SECTION_LABELS: { id: DecorSection; label: string }[] = [
  { id: 'muebles', label: '🪑 Muebles' },
  { id: 'comida', label: '🍕 Comida' },
  { id: 'baile', label: '💃 Baile' },
  { id: 'tienda', label: '🛍️ Tienda' },
  { id: 'medico', label: '🩺 Médico' },
  { id: 'ambiente', label: '🌿 Ambiente' },
];

export const DECOR_ITEMS: DecorItem[] = [
  // ---------- MUEBLES ----------
  {
    id: 'cama', name: 'Cama grande', emoji: '🛌', section: 'muebles',
    props: [
      { kind: 'box', args: [3.4, 0.5, 4.4], color: '#a8794f', pos: [0, 0.25, 0] },
      { kind: 'box', args: [3.3, 0.4, 4.3], color: '#fffdf6', pos: [0, 0.7, 0] },
      { kind: 'box', args: [3.35, 0.25, 2.8], color: '#ff9ec4', pos: [0, 0.98, 0.7] },
      { kind: 'box', args: [1.3, 0.3, 0.8], color: '#fff', pos: [-0.85, 1.05, -1.5] },
      { kind: 'box', args: [1.3, 0.3, 0.8], color: '#fff', pos: [0.85, 1.05, -1.5] },
      { kind: 'box', args: [3.7, 1.5, 0.3], color: '#8a5a2c', pos: [0, 0.75, -2.3] },
    ],
  },
  {
    id: 'sofa', name: 'Sofá de 3 plazas', emoji: '🛋️', section: 'muebles',
    props: [
      { kind: 'box', args: [4.4, 0.8, 1.8], color: '#5a8bd8', pos: [0, 0.4, 0] },
      { kind: 'box', args: [4.4, 1.4, 0.5], color: '#6b9cc8', pos: [0, 1.1, -0.75] },
      { kind: 'box', args: [0.5, 1.2, 1.8], color: '#5a8bd8', pos: [-2.15, 0.9, 0] },
      { kind: 'box', args: [0.5, 1.2, 1.8], color: '#5a8bd8', pos: [2.15, 0.9, 0] },
      { kind: 'box', args: [1.2, 0.3, 0.9], color: '#ffd45e', pos: [-1.1, 0.95, 0.2] },
      { kind: 'box', args: [1.2, 0.3, 0.9], color: '#ff8fb1', pos: [1.1, 0.95, 0.2] },
    ],
  },
  {
    id: 'puf', name: 'Puff', emoji: '🍑', section: 'muebles',
    props: [
      { kind: 'cyl', args: [0.75, 0.9, 0.7], color: '#ff8fb1', pos: [0, 0.35, 0] },
      { kind: 'cyl', args: [0.6, 0.6, 0.08], color: '#ffc9de', pos: [0, 0.72, 0] },
    ],
  },
  {
    id: 'estanteria', name: 'Estantería', emoji: '📚', section: 'muebles',
    props: [
      { kind: 'box', args: [1.8, 2.4, 0.6], color: '#a8794f', pos: [0, 1.2, 0] },
      { kind: 'box', args: [1.5, 0.5, 0.4], color: '#5a8bd8', pos: [0, 1.85, 0.12] },
      { kind: 'box', args: [1.5, 0.5, 0.4], color: '#f5b942', pos: [0, 1.15, 0.12] },
      { kind: 'box', args: [1.5, 0.5, 0.4], color: '#8ae08a', pos: [0, 0.45, 0.12] },
    ],
  },
  {
    id: 'tele', name: 'Tele gigante', emoji: '📺', section: 'muebles',
    props: [
      { kind: 'box', args: [2.8, 0.7, 1.1], color: '#8a5a2c', pos: [0, 0.35, 0] },
      { kind: 'box', args: [3.2, 1.9, 0.3], color: '#2f2740', pos: [0, 1.75, 0] },
      { kind: 'plane', args: [2.8, 1.5], color: '#6bdcff', pos: [0, 1.75, 0.17], trans: false },
    ],
  },
  {
    id: 'osito', name: 'Osito gigante', emoji: '🧸', section: 'muebles',
    props: [
      { kind: 'sphere', args: [0.75], color: '#c9915a', pos: [0, 0.7, 0] },
      { kind: 'sphere', args: [0.55], color: '#c9915a', pos: [0, 1.6, 0.15] },
      { kind: 'sphere', args: [0.2], color: '#a8794f', pos: [-0.42, 2.02, 0.1] },
      { kind: 'sphere', args: [0.2], color: '#a8794f', pos: [0.42, 2.02, 0.1] },
      { kind: 'sphere', args: [0.12], color: '#3a2f4a', pos: [0, 1.62, 0.62] },
    ],
  },
  {
    id: 'camita', name: 'Camita de mascotas', emoji: '🛏️', section: 'muebles',
    props: [
      { kind: 'box', args: [2.4, 0.4, 1.7], color: '#b5793f', pos: [0, 0.2, 0] },
      { kind: 'box', args: [2.3, 0.25, 1.6], color: '#ffe9c4', pos: [0, 0.52, 0] },
      { kind: 'box', args: [0.7, 0.3, 0.55], color: '#ff8fb1', pos: [-0.6, 0.7, 0] },
    ],
  },

  // ---------- COMIDA ----------
  {
    id: 'nevera', name: 'Nevera', emoji: '🧊', section: 'comida',
    props: [
      { kind: 'box', args: [1.4, 2.9, 1.2], color: '#e7f4ff', pos: [0, 1.45, 0] },
      { kind: 'box', args: [1.45, 0.1, 1.25], color: '#c9dcea', pos: [0, 1.9, 0] },
      { kind: 'box', args: [0.1, 0.7, 0.1], color: '#6f9cc0', pos: [-0.65, 2.4, 0.62] },
      { kind: 'box', args: [0.1, 0.6, 0.1], color: '#6f9cc0', pos: [-0.65, 1.2, 0.62] },
      { kind: 'box', args: [0.3, 0.3, 0.06], color: '#ff8fb1', pos: [0.3, 2.3, 0.62] },
    ],
  },
  {
    id: 'mesita', name: 'Mesa dulce', emoji: '🍩', section: 'comida',
    props: [
      { kind: 'box', args: [1.5, 0.12, 1], color: '#f4f2ee', pos: [0, 0.65, 0] },
      { kind: 'box', args: [0.12, 0.65, 0.12], color: '#b5793f', pos: [-0.6, 0.32, 0.38] },
      { kind: 'box', args: [0.12, 0.65, 0.12], color: '#b5793f', pos: [0.6, 0.32, 0.38] },
      { kind: 'box', args: [0.12, 0.65, 0.12], color: '#b5793f', pos: [-0.6, 0.32, -0.38] },
      { kind: 'box', args: [0.12, 0.65, 0.12], color: '#b5793f', pos: [0.6, 0.32, -0.38] },
      { kind: 'cyl', args: [0.26, 0.26, 0.14], color: '#ff8a5c', pos: [0, 0.78, 0] },
      { kind: 'cyl', args: [0.1, 0.1, 0.16], color: '#fff', pos: [0, 0.8, 0] },
    ],
  },
  {
    id: 'puesto', name: 'Puesto de comida', emoji: '⛺', section: 'comida',
    props: [
      { kind: 'box', args: [3, 1.2, 1.4], color: '#c9576b', pos: [0, 0.6, 0] },
      { kind: 'box', args: [3.4, 0.16, 1.8], color: '#fffdf6', pos: [0, 1.3, 0] },
      { kind: 'box', args: [3.4, 0.5, 0.1], color: '#ff8fb1', pos: [0, 1.6, -0.85] },
      ...[-1.1, -0.35, 0.4, 1.15].map((x, k): Prop => ({ kind: 'box', args: [0.66, 0.5, 0.1], color: k % 2 ? '#fffdf6' : '#ff6b6b', pos: [x, 1.58, -0.8] })),
      { kind: 'cyl', args: [0.2, 0.2, 0.5], color: '#6bdcff', pos: [0.8, 1.62, 0.2] },
    ],
  },

  // ---------- BAILE ----------
  {
    id: 'disco', name: 'Bola de disco', emoji: '🪩', section: 'baile',
    props: [
      { kind: 'cyl', args: [0.14, 0.14, 2.2], color: '#5a5a72', pos: [0, 1.1, 0] },
      { kind: 'sphere', args: [0.6], color: '#cfeaff', pos: [0, 2.5, 0] },
    ],
  },
  {
    id: 'alfombra', name: 'Alfombra', emoji: '🟪', section: 'baile',
    props: [
      { kind: 'cyl', args: [2.1, 2.2, 0.05], color: '#c98fd0', pos: [0, 0.03, 0] },
      { kind: 'cyl', args: [1.5, 1.6, 0.06], color: '#b06ab0', pos: [0, 0.04, 0] },
    ],
  },
  {
    id: 'arcoiris', name: 'Escalera arcoíris', emoji: '🌈', section: 'baile',
    props: [
      { kind: 'box', args: [1.4, 0.3, 0.5], color: '#ff5c5c', pos: [0, 0.15, 0.8] },
      { kind: 'box', args: [1.4, 0.3, 0.5], color: '#ff8a3c', pos: [0, 0.45, 0.4] },
      { kind: 'box', args: [1.4, 0.3, 0.5], color: '#ffd45e', pos: [0, 0.75, 0] },
      { kind: 'box', args: [1.4, 0.3, 0.5], color: '#8ae08a', pos: [0, 1.05, -0.4] },
      { kind: 'box', args: [1.4, 0.3, 0.5], color: '#6bdcff', pos: [0, 1.35, -0.8] },
    ],
  },
  {
    id: 'piano', name: 'Piano de cola', emoji: '🎹', section: 'baile',
    props: [
      { kind: 'box', args: [3.4, 0.16, 1.8], color: '#2f2740', pos: [0, 1.1, 0] },
      ...Array.from({ length: 10 }, (_, k): Prop => ({ kind: 'box', args: [0.28, 0.1, 0.55], color: '#fffdf6', pos: [-1.55 + k * 0.345, 1.14, 1.05] })),
      { kind: 'box', args: [0.16, 1, 0.16], color: '#2f2740', pos: [-1.5, 0.5, 0.6] },
      { kind: 'box', args: [0.16, 1, 0.16], color: '#2f2740', pos: [1.5, 0.5, 0.6] },
      { kind: 'box', args: [0.16, 1.1, 0.16], color: '#2f2740', pos: [0, 0.55, -0.6] },
    ],
  },

  // ---------- TIENDA ----------
  {
    id: 'percha', name: 'Percha de ropa', emoji: '👗', section: 'tienda',
    props: [
      { kind: 'cyl', args: [0.08, 0.08, 2.2], color: '#8a8a9a', pos: [-1.4, 1.1, 0] },
      { kind: 'cyl', args: [0.08, 0.08, 2.2], color: '#8a8a9a', pos: [1.4, 1.1, 0] },
      { kind: 'box', args: [3, 0.12, 0.12], color: '#8a8a9a', pos: [0, 2.2, 0] },
      ...[-0.9, 0, 0.9].map((x, k): Prop => ({ kind: 'box', args: [0.6, 1, 0.25], color: ['#ff8fb1', '#6bdcff', '#ffd45e'][k], pos: [x, 1.55, 0] })),
    ],
  },
  {
    id: 'escaparate', name: 'Escaparate', emoji: '🪟', section: 'tienda',
    props: [
      { kind: 'box', args: [2.8, 2.4, 1.4], color: '#f4f2ee', pos: [0, 1.2, 0] },
      { kind: 'plane', args: [2.5, 1.9], color: '#9fd8ff', pos: [0, 1.35, 0.72], trans: false },
      { kind: 'cyl', args: [0.4, 0.5, 1.1], color: '#c9576b', pos: [-0.6, 0.75, 0.2] },
      { kind: 'sphere', args: [0.35], color: '#e6b17e', pos: [-0.6, 1.5, 0.2] },
      { kind: 'box', args: [0.7, 1.2, 0.5], color: '#5a8bd8', pos: [0.7, 0.8, 0.1] },
    ],
  },
  {
    id: 'caja', name: 'Caja registradora', emoji: '💰', section: 'tienda',
    props: [
      { kind: 'box', args: [2, 1.1, 0.9], color: '#3f8fbf', pos: [0, 0.55, 0] },
      { kind: 'box', args: [0.7, 0.5, 0.5], color: '#f4f2ee', pos: [0.4, 1.35, 0] },
      { kind: 'box', args: [1.6, 0.16, 0.7], color: '#fffdf6', pos: [0, 1.14, 0] },
    ],
  },

  // ---------- AMBIENTE ----------
  {
    id: 'lampara', name: 'Lámpara', emoji: '💡', section: 'ambiente',
    props: [
      { kind: 'cyl', args: [0.4, 0.5, 0.12], color: '#3a2f4a', pos: [0, 0.06, 0] },
      { kind: 'cyl', args: [0.08, 0.08, 2.2], color: '#5a5a72', pos: [0, 1.2, 0] },
      { kind: 'cone', args: [0.7, 0.9], color: '#ffd45e', pos: [0, 2.6, 0] },
    ],
  },
  {
    id: 'planta', name: 'Planta', emoji: '🪴', section: 'ambiente',
    props: [
      { kind: 'cyl', args: [0.42, 0.36, 0.7], color: '#c96a3b', pos: [0, 0.35, 0] },
      { kind: 'cone', args: [0.75, 1.6], color: '#4d9e5f', pos: [0, 1.4, 0] },
      { kind: 'sphere', args: [0.4], color: '#57a860', pos: [0.3, 1.1, 0.2] },
    ],
  },
  {
    id: 'fuente', name: 'Fuente de salón', emoji: '⛲', section: 'ambiente',
    props: [
      { kind: 'cyl', args: [1.5, 1.7, 0.6], color: '#cfe0ea', pos: [0, 0.3, 0] },
      { kind: 'cyl', args: [1.2, 1.2, 0.12], color: '#7fd0f7', pos: [0, 0.62, 0] },
      { kind: 'cyl', args: [0.45, 0.6, 1.4], color: '#a8c4d8', pos: [0, 1.3, 0] },
      { kind: 'cyl', args: [1.1, 0.9, 0.35], color: '#cfe0ea', pos: [0, 2.2, 0] },
      { kind: 'sphere', args: [0.3], color: '#bfeaff', pos: [0, 2.6, 0] },
    ],
  },

  // ---------- MEDICO ----------
  {
    id: 'camilla', name: 'Camilla hospital', emoji: '🛌', section: 'medico',
    props: [
      { kind: 'box', args: [3.2, 0.24, 1.5], color: '#cfe0ea', pos: [0, 1.05, 0] },
      { kind: 'box', args: [3.2, 0.5, 0.25], color: '#8fd0a0', pos: [-1.1, 1.42, 0], rot: [0, 0, 0.5] },
      { kind: 'cyl', args: [0.12, 0.12, 1], color: '#5a5a72', pos: [-1.3, 0.5, 0.55] },
      { kind: 'cyl', args: [0.12, 0.12, 1], color: '#5a5a72', pos: [1.3, 0.5, 0.55] },
      { kind: 'cyl', args: [0.12, 0.12, 1], color: '#5a5a72', pos: [-1.3, 0.5, -0.55] },
      { kind: 'cyl', args: [0.12, 0.12, 1], color: '#5a5a72', pos: [1.3, 0.5, -0.55] },
      { kind: 'box', args: [1.2, 0.3, 1.1], color: '#ff8fb1', pos: [0.8, 1.3, 0] },
    ],
  },
  {
    id: 'vending', name: 'Máquina snacks', emoji: '🥤', section: 'medico',
    props: [
      { kind: 'box', args: [1.6, 2.6, 0.9], color: '#3f8fbf', pos: [0, 1.3, 0] },
      { kind: 'plane', args: [1.1, 1.6], color: '#0d2b3e', pos: [0, 1.7, 0.47], trans: false },
      ...[0.9, 1.4, 1.9].flatMap((y): Prop[] =>
        [-0.3, 0.1, 0.5].map((dx, k): Prop => ({ kind: 'box', args: [0.16, 0.2, 0.16], color: ['#ff6b8a', '#ffd45e', '#8ae08a'][k], pos: [dx, y, 0.5] }))),
      { kind: 'box', args: [1.2, 0.4, 0.5], color: '#2f2740', pos: [0, 0.35, 0.5] },
    ],
  },
  {
    id: 'tobogan', name: 'Tobogán', emoji: '🛝', section: 'baile',
    props: [
      { kind: 'box', args: [1.8, 2.2, 1.8], color: '#5a8bd8', pos: [0.4, 1.1, 1.4] },
      { kind: 'box', args: [1.4, 0.2, 3.8], color: '#f5b942', pos: [-0.9, 1.5, -0.7], rot: [0.5, 0, 0] },
      { kind: 'box', args: [1.4, 0.5, 0.8], color: '#8a5a2c', pos: [-1.9, 0.25, -2.3] },
    ],
  },
  {
    id: 'pizarra', name: 'Pizarra', emoji: '🖍️', section: 'muebles',
    props: [
      { kind: 'box', args: [3, 1.9, 0.16], color: '#3f7d5a', pos: [0, 1.6, 0] },
      { kind: 'box', args: [3.3, 2.2, 0.1], color: '#8a5a2c', pos: [0, 1.6, -0.05] },
      { kind: 'box', args: [3, 0.14, 0.3], color: '#8a5a2c', pos: [0, 0.62, 0.1] },
      { kind: 'box', args: [0.4, 0.12, 0.12], color: '#ff8fb1', pos: [-0.8, 0.76, 0.1] },
    ],
  },
  {
    id: 'lavacabezas', name: 'Lavacabezas', emoji: '🫧', section: 'medico',
    props: [
      { kind: 'box', args: [2.4, 0.9, 1.4], color: '#fff', pos: [0, 0.45, 0] },
      { kind: 'cyl', args: [0.8, 0.8, 0.3], color: '#2f2740', pos: [-0.9, 0.95, 0] },
      { kind: 'box', args: [2.2, 0.8, 0.5], color: '#cc4444', pos: [0.7, 1, 0], rot: [0, 0, 0.35] },
    ],
  },
  {
    id: 'sillon', name: 'Sillón de pelu', emoji: '💇', section: 'tienda',
    props: [
      { kind: 'cyl', args: [0.55, 0.7, 0.4], color: '#8a8a9a', pos: [0, 0.2, 0] },
      { kind: 'box', args: [1.1, 0.4, 1.2], color: '#cc3333', pos: [0, 0.95, 0] },
      { kind: 'box', args: [0.35, 1.3, 1.2], color: '#cc3333', pos: [0.55, 1.5, 0] },
      { kind: 'box', args: [0.16, 0.5, 1.1], color: '#5a5a72', pos: [-0.1, 1.35, 0.68] },
      { kind: 'box', args: [0.16, 0.5, 1.1], color: '#5a5a72', pos: [-0.1, 1.35, -0.68] },
    ],
  },
];

export function decorById(id: string): DecorItem | undefined {
  return DECOR_ITEMS.find((d) => d.id === id);
}

// Muebles que al tocarlos hacen algo (estilo ZEPETO: tu casa, tus reglas)
export interface ItemFunc {
  anim: 'eat' | 'sleep' | 'dance' | 'sit'
  need: 'hunger' | 'energy' | 'happy'
  boost: number
  msgs: string[]
}

export const ITEM_FUNC: Record<string, ItemFunc> = {
  cama: { anim: 'sleep', need: 'energy', boost: 45, msgs: ['😴 Tu cama, tu siesta.', '🌙 Qué blandita la tuya.', '⚡ ¡Energía recargada!'] },
  camita: { anim: 'sleep', need: 'energy', boost: 40, msgs: ['😴 ¡Qué camita tan cuqui!', '⚡ ¡A despertar!'] },
  nevera: { anim: 'eat', need: 'hunger', boost: 40, msgs: ['🥛 De tu nevera, ¡leche!', '🍎 Cruj cruj...', '🍰 ¡Hasta hay tarta!'] },
  mesita: { anim: 'eat', need: 'hunger', boost: 30, msgs: ['🍩 Merienda en tu mesa dulce.', '🧁 Un donut y otro... y otro.'] },
  puesto: { anim: 'eat', need: 'hunger', boost: 34, msgs: ['🌭 ¡Bocadillo del puesto!', '🥤 Con refresco bien frío.'] },
  sofa: { anim: 'sit', need: 'energy', boost: 28, msgs: ['🛋️ Tu sofá de 3 plazas.', '📖 Lecturita cómoda.'] },
  puf: { anim: 'sit', need: 'energy', boost: 18, msgs: ['🪑 Sentadita en el puf.', '💭 Cuentas nubes.'] },
  osito: { anim: 'sit', need: 'energy', boost: 20, msgs: ['🧸 Abrazo de osito gigante.', '💤 Siesta con el peluche.'] },
  caja: { anim: 'sit', need: 'happy', boost: 16, msgs: ['💰 ¡Tú haces de cajero!', '🔔 Din-din, ¡vende mucho!'] },
  disco: { anim: 'dance', need: 'happy', boost: 34, msgs: ['🪩 ¡Discoteca en casa!', '🕺 Bailas hasta abajo.'] },
  arcoiris: { anim: 'dance', need: 'happy', boost: 22, msgs: ['🌈 Saltas los escaloncitos.', '🎨 Tu escalera de juego.'] },
  tele: { anim: 'sit', need: 'happy', boost: 20, msgs: ['📺 Tu serie favorita.', '🍿 Palomitas opcionales.'] },
  piano: { anim: 'dance', need: 'happy', boost: 28, msgs: ['🎹 ¡Tocas una melodía loca!', '🎶 Do re mi... ¡y baile!'] },
  alfombra: { anim: 'dance', need: 'happy', boost: 18, msgs: ['💃 Tu pista de baile privada.', '🌀 ¡Vueltas sobre la alfombra!'] },
  percha: { anim: 'dance', need: 'happy', boost: 26, msgs: ['👗 ¡Desfile de modas!', '🕺 Te pruebas todo y sales pasarela.'] },
  estanteria: { anim: 'sit', need: 'happy', boost: 16, msgs: ['📚 Eliges cuento de tu estantería.', '🦕 ¡Uno de dinosaurios!'] },
  camilla: { anim: 'sleep', need: 'energy', boost: 42, msgs: ['🛏️ "Descansa, campeón."', '💤 La camilla es súper cómoda.', '⚡ ¡Recargada como nueva!'] },
  vending: { anim: 'eat', need: 'hunger', boost: 30, msgs: ['🥤 ¡Bip! Sale un refresco.', '🍫 Y una chocolatina de premio.'] },
  tobogan: { anim: 'dance', need: 'happy', boost: 32, msgs: ['🛝 ¡Puuush! El mejor deslizamiento.', '🏁 Repites tres veces seguidas.'] },
  pizarra: { anim: 'sit', need: 'happy', boost: 20, msgs: ['🖍️ Dibujas un sol sonriente.', '📐 ¡Ecuación resuelta!'] },
  lavacabezas: { anim: 'sit', need: 'energy', boost: 24, msgs: ['🫧 Mucha espuma y cosquillas.', '🌸 Hueles a fresas todo el día.'] },
  sillon: { anim: 'sit', need: 'happy', boost: 26, msgs: ['💇 ¡Chas chas! Melena nueva.', '✂️ Un flequillo de revista.'] },
};
