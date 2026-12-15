// Definiciones 3D de los 8 lugares de Mimi Word (datos puros; el motor está en game3d.ts).
// Suelo 26x18 como máximo; pared trasera en z≈-8; la cámara mira desde +z.

import type { Loc3, Prop } from './game3d';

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

export const LOC3: Loc3[] = [
  {
    id: 'casa',
    name: 'Mi Casa',
    emoji: '🏠',
    sky: '#efe6ff',
    ground: { w: 26, d: 18, color: '#d9a066' },
    props: [
      ...wallSet('#f5b7a0', '#f0a98e'),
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
    sky: '#bfe6ff',
    ground: { w: 26, d: 18, color: '#93d47f' },
    props: [
      ...tree(-10, -4), ...tree(10, -5), ...tree(-3, -7),
      { kind: 'sphere', args: [1.4], color: '#ffd45e', pos: [8, 9, -6] },
      // columpio
      { kind: 'box', args: [4.4, 0.3, 0.3], color: '#c9c7d8', pos: [4, 3.2, -2] },
      { kind: 'box', args: [0.25, 3.2, 0.25], color: '#9a96b5', pos: [2, 1.6, -2] },
      { kind: 'box', args: [0.25, 3.2, 0.25], color: '#9a96b5', pos: [6, 1.6, -2] },
      { kind: 'box', args: [0.08, 1.4, 0.08], color: '#5a5a72', pos: [3.4, 2.4, -2] },
      { kind: 'box', args: [0.08, 1.4, 0.08], color: '#5a5a72', pos: [4.6, 2.4, -2] },
      { kind: 'box', args: [1.2, 0.12, 0.5], color: '#5a8bd8', pos: [4, 1.6, -2] },
      // banco
      { kind: 'box', args: [2.6, 0.18, 0.8], color: '#b5793f', pos: [-5, 0.85, 1] },
      { kind: 'box', args: [2.6, 0.8, 0.16], color: '#b5793f', pos: [-5, 1.4, 0.65] },
      { kind: 'box', args: [0.18, 0.8, 0.7], color: '#8a5a2c', pos: [-6.1, 0.4, 1] },
      { kind: 'box', args: [0.18, 0.8, 0.7], color: '#8a5a2c', pos: [-3.9, 0.4, 1] },
      // puesto de helados
      { kind: 'box', args: [2.6, 1.6, 1.4], color: '#ff8fa3', pos: [1, 0.8, 5] },
      { kind: 'box', args: [3, 0.2, 1.8], color: '#fff', pos: [1, 1.7, 5] },
      { kind: 'cone', args: [0.5, 1], color: '#ffd45e', pos: [1, 2.4, 5] },
      // estanque y flores
      { kind: 'cyl', args: [2.2, 2.4, 0.2], color: '#4aa8e0', pos: [-9, 0.11, 6] },
      flower(-7, 3, '#ff6b8a'), flower(-8.5, 4.2, '#ffd45e'), flower(7, 2, '#ff8fb1'), flower(8.5, 5, '#fff'),
      // farolillos
      { kind: 'cyl', args: [0.12, 0.16, 3], color: '#3a2f4a', pos: [0, 1.5, -5] },
      { kind: 'sphere', args: [0.4], color: '#ffe9a0', pos: [0, 3.2, -5] },
    ],
    stations: [
      { id: 'columpio', label: '🎠 Columpio', x: 4, z: -0.4, need: 'happy', boost: 38, anim: 'dance', msgs: ['🎠 ¡Más alto!', '🚀 Casi tocas el sol.', '😆 ¡Qué vértigo!'] },
      { id: 'banco', label: '🪑 Descansar', x: -5, z: 2.2, need: 'energy', boost: 24, anim: 'sit', msgs: ['🪑 Un ratito de siesta solar.', '🎵 Suena música de fondo.', '🍦 Pasa el heladero.'] },
      { id: 'puesto', label: '🍦 Helados', x: 1, z: 3.4, need: 'hunger', boost: 32, anim: 'eat', msgs: ['🍦 ¡Doble de chocolate!', '🍓 De fresa, el favorito.', '🍨 ¡Goteo de helado!'] },
    ],
    pets: [
      { id: 'michi', name: 'Michi', color: '#f5b942', x: -8, z: 7, wander: [[-9, 6], [-6, 3], [2, -3], [6, 1]], msgs: ['🐈 ¡Prrrr!', '🧶 Persigue un ovillo.', '🌞 Se estira al sol.'] },
    ],
    spawns: [[-2, 4], [3, 4], [-6, 5]],
  },
  {
    id: 'playa',
    name: 'Playa',
    emoji: '🏖️',
    sky: '#bfeaff',
    ground: { w: 26, d: 18, color: '#f7e3a1' },
    props: [
      // mar al fondo
      { kind: 'plane', args: [40, 16], color: '#4aa8e0', pos: [0, 0.02, -14], rot: [-Math.PI / 2, 0, 0] },
      { kind: 'sphere', args: [1.6], color: '#ffe066', pos: [-10, 9, -12] },
      // palmera
      { kind: 'cyl', args: [0.25, 0.4, 4], color: '#a06a3a', pos: [11, 2, -4] },
      ...[0, 1.2, 2.4, 3.6, 5].map((a): Prop => ({ kind: 'cone', args: [0.5, 2.2], color: '#5fb86b', pos: [11 + Math.cos(a) * 1.4, 4.2, -4 + Math.sin(a) * 1.4], rot: [Math.sin(a) * 0.9, 0, Math.cos(a) * 0.9] })),
      // sombrilla y toalla
      { kind: 'cyl', args: [0.1, 0.1, 3], color: '#b5793f', pos: [-6, 1.5, 2] },
      { kind: 'cone', args: [2.2, 1.2], color: '#ff6b6b', pos: [-6, 3.2, 2] },
      { kind: 'box', args: [2.4, 0.08, 1.2], color: '#6bdcff', pos: [-6, 0.06, 3.4] },
      // pelota y castillo
      { kind: 'sphere', args: [0.5], color: '#ff6b6b', pos: [1, 0.5, 4] },
      { kind: 'box', args: [1.6, 1, 1.6], color: '#e8d5a0', pos: [7, 0.5, -1] },
      { kind: 'box', args: [0.8, 0.7, 0.8], color: '#e8d5a0', pos: [7, 1.4, -1] },
      // barcas
      { kind: 'box', args: [2.4, 0.5, 1], color: '#fff', pos: [-3, 0.1, -9] },
      { kind: 'box', args: [1.4, 0.5, 1], color: '#ff8a5c', pos: [4, 0.1, -10] },
      flower(-11, 5, '#ffd45e'), flower(-10, 3, '#ff8fb1'),
    ],
    stations: [
      { id: 'nada', label: '🏊 ¡Al agua!', x: 0, z: -6.5, need: 'happy', boost: 36, anim: 'dance', msgs: ['🏊 ¡Ploc! Agua fresquita.', '🌊 Sobrevives a la ola.', '🐠 Un pez te saluda.'] },
      { id: 'helado', label: '🍦 Helados', x: -3.5, z: 4.5, need: 'hunger', boost: 34, anim: 'eat', msgs: ['🍦 ¡Helado de mango!', '🍫 Dos bolas, ¡sí!', '🐞 ¡Una avispa merodea!'] },
      { id: 'sombra', label: '🏖️ Tumbarse', x: -6, z: 4.8, need: 'energy', boost: 28, anim: 'sit', msgs: ['🏖️ A la sombra del toldo.', '🎧 Olas de fondo... paz.', '🦪 ¡Se acerca un cangrejo!'] },
    ],
    pets: [
      { id: 'ola', name: 'Ola', color: '#fff', x: 5, z: 3, wander: [[-2, -5], [3, 0], [8, 3], [-5, 5]], msgs: ['🐕 ¡Corre tras la ola!', '🥥 Te trae un coco.', '🏐 ¡Volea la pelota!'] },
    ],
    spawns: [[-3, 6], [2, 6], [7, 5]],
  },
  {
    id: 'colegio',
    name: 'Colegio',
    emoji: '🎒',
    sky: '#fff2d6',
    ground: { w: 26, d: 18, color: '#c9d6e8' },
    props: [
      ...wallSet('#f7edd2', '#f0e2c0'),
      // pizarra gigante
      { kind: 'box', args: [7, 3.2, 0.2], color: '#3f7d5a', pos: [-4, 2.6, -7.95] },
      { kind: 'box', args: [7.4, 3.6, 0.15], color: '#8a5a2c', pos: [-4, 2.6, -8.05] },
      // reloj
      { kind: 'cyl', args: [0.8, 0.8, 0.15], color: '#fff', pos: [4, 4, -7.85], rot: [Math.PI / 2, 0, 0] },
      // pupitres
      ...[-8, -4, 0].flatMap((x): Prop[] => [
        { kind: 'box', args: [2.2, 0.16, 1.2], color: '#b5793f', pos: [x, 1.1, -3] },
        { kind: 'box', args: [0.14, 1, 0.14], color: '#6a6a80', pos: [x - 0.9, 0.5, -3] },
        { kind: 'box', args: [0.14, 1, 0.14], color: '#6a6a80', pos: [x + 0.9, 0.5, -3] },
        { kind: 'box', args: [1, 0.14, 1], color: '#ff8a5c', pos: [x, 0.7, -1.4] },
      ]),
      // estantería de cuentos
      { kind: 'box', args: [2.6, 3.4, 0.7], color: '#a06a3a', pos: [11, 1.7, -5] },
      ...[2.6, 1.8, 1].map((y, i): Prop => ({ kind: 'box', args: [2.2, 0.5, 0.6], color: ['#ff8fa3', '#6bdcff', '#ffd45e'][i], pos: [11, y, -5] })),
      // puerta del gimnasio
      { kind: 'box', args: [2.2, 3.8, 0.3], color: '#d8505f', pos: [12.85, 1.9, 2] },
      // plantas del hall
      { kind: 'cone', args: [0.7, 1.8], color: '#5fb86b', pos: [2, 1.3, -6.5] },
      { kind: 'cyl', args: [0.4, 0.35, 0.8], color: '#c96a3b', pos: [2, 0.4, -6.5] },
    ],
    stations: [
      { id: 'lectura', label: '📚 Leer', x: 8.8, z: -3.4, need: 'happy', boost: 28, anim: 'sit', msgs: ['📚 Devoras un cuento.', '🦕 ¡Dinosaurios!', '🖍️ Dibujas tu final.'] },
      { id: 'patio', label: '⚽ Recreo', x: 0, z: 4, need: 'happy', boost: 38, anim: 'dance', msgs: ['⚽ ¡Gol del recreo!', '🏃 ¡Récord corriendo!', '🤾 ¡La comba sin parar!'] },
      { id: 'comedor', label: '🥪 Merienda', x: -7, z: 4.5, need: 'hunger', boost: 36, anim: 'eat', msgs: ['🥪 ¡Bocata de chocolate!', '🍪 Galletas de la profe.', '🧃 Zumo fresquito.'] },
    ],
    pets: [],
    spawns: [[-4, 2], [2, 2], [8, 2]],
  },
  {
    id: 'pelu',
    name: 'Estudio de Estilos',
    emoji: '💇',
    sky: '#ffe4ef',
    ground: { w: 26, d: 18, color: '#e9c3d6' },
    props: [
      ...wallSet('#ffd9e8', '#ffc9de'),
      // espejos del fondo
      ...[-8, -3, 2].map((x): Prop => ({ kind: 'cyl', args: [1.2, 1.2, 0.15], color: '#cfeaff', pos: [x, 2.6, -7.8], rot: [Math.PI / 2, 0, 0] })),
      // silla de peluquería (la del corte)
      { kind: 'box', args: [1.4, 0.3, 1.4], color: '#b18cff', pos: [-3, 0.9, -5.6] },
      { kind: 'box', args: [1.4, 1.4, 0.3], color: '#b18cff', pos: [-3, 1.7, -6.2] },
      { kind: 'cyl', args: [0.3, 0.5, 0.8], color: '#9a96b5', pos: [-3, 0.4, -5.6] },
      // lavabo
      { kind: 'box', args: [2.4, 1, 1.6], color: '#fff', pos: [-11, 0.5, -3] },
      { kind: 'cyl', args: [0.8, 0.8, 0.3], color: '#cfeaff', pos: [-11, 1.05, -3] },
      // estantería de tintes con botes de colores
      { kind: 'box', args: [4, 3.2, 0.8], color: '#fff', pos: [8, 1.6, -7.6] },
      ...[-1.2, 0, 1.2].flatMap((dx, i): Prop[] =>
        [2.4, 1.6].map((y): Prop => ({ kind: 'sphere', args: [0.32], color: ['#ff6b8a', '#9d5bd2', '#6bdcff'][i], pos: [8 + dx, y, -7.2] }))),
      // secador de pie
      { kind: 'cyl', args: [0.12, 0.3, 2.2], color: '#9a96b5', pos: [1, 1.1, -5.4] },
      { kind: 'sphere', args: [0.6], color: '#ff8fb1', pos: [1, 2.5, -5.4] },
      // plantas y espejo decorativo
      { kind: 'cone', args: [0.7, 1.8], color: '#5fb86b', pos: [12, 1.3, 3] },
      { kind: 'cyl', args: [0.4, 0.35, 0.8], color: '#c96a3b', pos: [12, 0.4, 3] },
    ],
    stations: [
      { id: 'corte', label: '💇 Cortar', x: -3, z: -4, need: 'happy', boost: 30, anim: 'sit', msgs: ['💇 ¡Chas chas! Melena nueva.', '✂️ Un flequillo precioso.', '🪮 ¡Qué pelo más suave!'] },
      { id: 'lavado', label: '🫧 Lavar', x: -9.4, z: -1.6, need: 'energy', boost: 22, anim: 'sit', msgs: ['🫧 ¡Mucha espuma!', '💆 Masaje capilar.', '🌸 Hueles a fresas.'] },
      { id: 'tinte', label: '🎨 Tinte', x: 8, z: -6, need: 'happy', boost: 34, anim: 'sit', msgs: ['🌈 ¡Mechas arcoíris!', '💜 Morado mágico.', '🩵 Azul cielo.'] },
    ],
    pets: [],
    spawns: [[-6, 1], [0, 2], [6, 1]],
  },
  {
    id: 'centro',
    name: 'Centro Comercial',
    emoji: '🛍️',
    sky: '#fdeaf4',
    ground: { w: 26, d: 18, color: '#f0e3ea' },
    props: [
      ...wallSet('#ffe1ee', '#f5cfe2'),
      // escaparate
      { kind: 'plane', args: [10, 3.4], color: '#cfeaff', pos: [-4, 2.4, -7.95] },
      { kind: 'box', args: [10.4, 0.5, 0.4], color: '#ff8fb1', pos: [-4, 4.4, -7.9] },
      // percha de ropa (cajas de colores)
      { kind: 'box', args: [3.4, 2.6, 0.6], color: '#fff', pos: [-8, 1.3, -3] },
      ...[-1, 0, 1].map((i, n): Prop => ({ kind: 'box', args: [0.7, 0.9, 0.3], color: ['#ff6b8a', '#6bdcff', '#ffd45e'][n], pos: [-8 + i, 2.2, -2.6] })),
      // escalera mecánica
      { kind: 'box', args: [3, 0.4, 7], color: '#9a96b5', pos: [10, 2, -4], rot: [0.5, 0, 0] },
      { kind: 'box', args: [0.4, 1.2, 7], color: '#c9c7d8', pos: [8.7, 2.8, -4], rot: [0.5, 0, 0] },
      { kind: 'box', args: [0.4, 1.2, 7], color: '#c9c7d8', pos: [11.3, 2.8, -4], rot: [0.5, 0, 0] },
      // fuente central
      { kind: 'cyl', args: [2.2, 2.4, 0.5], color: '#cfe0ea', pos: [0, 0.25, 0] },
      { kind: 'cyl', args: [0.5, 0.8, 1.4], color: '#a8c4d8', pos: [0, 1.1, 0] },
      // puesto de pizza
      { kind: 'box', args: [3.4, 1.6, 1.6], color: '#ff6b6b', pos: [6, 0.8, 4] },
      { kind: 'box', args: [3.8, 0.3, 2], color: '#ffd45e', pos: [6, 1.75, 4] },
      { kind: 'sphere', args: [0.5], color: '#fff', pos: [6, 2.2, 4] },
      // música: altavoces cabina
      { kind: 'box', args: [2.4, 2.6, 1.6], color: '#3f4a63', pos: [-10.5, 1.3, 4] },
      { kind: 'cyl', args: [0.5, 0.5, 0.2], color: '#111', pos: [-10.5, 1.6, 3.2] },
    ],
    stations: [
      { id: 'probar', label: '👗 Probarse', x: -8, z: -1.4, need: 'happy', boost: 30, anim: 'sit', msgs: ['👗 ¡El vestido, sí!', '🧥 Chaqueta elegida.', '🎽 Tres camisetas de colores.'] },
      { id: 'musica', label: '🎧 Música', x: -10.5, z: 5.4, need: 'happy', boost: 34, anim: 'dance', msgs: ['🎧 ¡Baile entre pasillos!', '🥁 ¡Bum bum!', '🎹 Una melodía loca.'] },
      { id: 'comida', label: '🍕 Comer', x: 6, z: 5.4, need: 'hunger', boost: 38, anim: 'eat', msgs: ['🍕 Porción gigante.', '🍦 Helado de fresa.', '🥤 Refresco fresquito.'] },
    ],
    pets: [],
    spawns: [[-3, 5], [3, 5], [0, 3]],
  },
  {
    id: 'hospital',
    name: 'Hospital',
    emoji: '🏥',
    sky: '#e8f4fb',
    ground: { w: 26, d: 18, color: '#d5e2ec' },
    props: [
      ...wallSet('#eef6fb', '#dfeef6'),
      // cruz roja señalética
      { kind: 'box', args: [1.4, 0.5, 0.2], color: '#ff5c5c', pos: [0, 4.6, -7.9] },
      { kind: 'box', args: [0.5, 1.4, 0.2], color: '#ff5c5c', pos: [0, 4.6, -7.9] },
      // camilla de revisión
      { kind: 'box', args: [3.4, 0.4, 1.6], color: '#fff', pos: [-9, 1, -4] },
      { kind: 'box', args: [3.4, 0.5, 0.2], color: '#8fd0a0', pos: [-9, 1.5, -4.8] },
      { kind: 'cyl', args: [0.15, 0.15, 1], color: '#9a96b5', pos: [-9, 0.4, -4] },
      { kind: 'sphere', args: [0.35], color: '#cfeaff', pos: [-7.4, 2.6, -4.6] },
      // ambulancia de juguete tamaño sala
      { kind: 'box', args: [5, 2.2, 2.4], color: '#ff6b6b', pos: [8, 1.5, -4] },
      { kind: 'box', args: [2.4, 1.4, 2.2], color: '#fff', pos: [10.8, 1.2, -4] },
      ...[6.5, 9.5].flatMap((x): Prop[] => [
        { kind: 'cyl', args: [0.6, 0.6, 0.4], color: '#2f2740', pos: [x, 0.6, -2.85], rot: [Math.PI / 2, 0, 0] },
      ]),
      { kind: 'box', args: [0.9, 0.35, 0.1], color: '#fff', pos: [8, 2.4, -2.75] },
      // recepción
      { kind: 'box', args: [4, 1.3, 1.2], color: '#6bdcff', pos: [0, 0.65, -5] },
      // máquina de premios
      { kind: 'box', args: [1.8, 3, 1.4], color: '#ff8fb1', pos: [12, 1.5, 2] },
      ...[-0.4, 0, 0.4].flatMap((dx, i): Prop[] => [
        { kind: 'sphere', args: [0.25], color: ['#ffd45e', '#6bdcff', '#8ae08a'][i], pos: [12 + dx, 2.4, 1.3] },
      ]),
      // macetas y plantas
      { kind: 'cone', args: [0.8, 1.8], color: '#5fb86b', pos: [-12, 1.3, 2] },
      { kind: 'cyl', args: [0.45, 0.4, 0.8], color: '#c96a3b', pos: [-12, 0.4, 2] },
    ],
    stations: [
      { id: 'camilla', label: '🩺 Revisión', x: -9, z: -2.2, need: 'energy', boost: 32, anim: 'sit', msgs: ['🩺 "Todo perfecto."', '🍬 Caramelo de valiente.', '🧸 Te regalan un osito.'] },
      { id: 'juegos', label: '🧩 Juegos', x: 0, z: 3, need: 'happy', boost: 32, anim: 'dance', msgs: ['🧩 Puzle gigante.', '🎨 Dibujas una ambulancia.', '🃏 ¡Ganas la partida!'] },
      { id: 'cafeteria', label: '🍎 Snacks', x: 12, z: 4.5, need: 'hunger', boost: 34, anim: 'eat', msgs: ['🍎 ¡Manzana energética!', '🥣 Sopa deliciosa.', '🍏 "Come y correrás más."'] },
    ],
    pets: [],
    spawns: [[-4, 4], [2, 4], [7, 3]],
  },
  {
    id: 'mascotas',
    name: 'Parque de Mascotas',
    emoji: '🐶',
    sky: '#d7f0ff',
    ground: { w: 26, d: 18, color: '#93d47f' },
    props: [
      // valla de madera
      ...[-12, -9, -6, -3, 0, 3, 6, 9, 12].map((x): Prop => ({ kind: 'box', args: [0.25, 1.4, 0.25], color: '#b5793f', pos: [x, 0.7, -7.5] })),
      { kind: 'box', args: [26, 0.25, 0.2], color: '#b5793f', pos: [0, 1.2, -7.5] },
      // túnel de agilidad
      { kind: 'cyl', args: [1.1, 1.1, 4], color: '#ff8a5c', pos: [6, 0.6, 0], rot: [0, 0, Math.PI / 2] },
      // fuente de agua
      { kind: 'cyl', args: [1.6, 1.8, 0.6], color: '#a8b7c9', pos: [-6, 0.3, -4] },
      { kind: 'cyl', args: [0.4, 0.6, 1.2], color: '#8fa3b5', pos: [-6, 1, -4] },
      { kind: 'sphere', args: [0.5], color: '#6bdcff', pos: [-6, 1.9, -4] },
      // caseta
      { kind: 'box', args: [2.6, 1.8, 2.4], color: '#c98a4b', pos: [-10, 0.9, 3] },
      { kind: 'cone', args: [2, 1.2], color: '#8a5a2c', pos: [-10, 2.4, 3], rot: [0, Math.PI / 4, 0] },
      { kind: 'box', args: [0.9, 1.2, 0.1], color: '#5a3a2c', pos: [-10, 0.6, 4.25] },
      // bancos y pelotas
      { kind: 'box', args: [2.2, 0.16, 0.7], color: '#b5793f', pos: [2, 0.8, 5.5] },
      { kind: 'sphere', args: [0.35], color: '#ff6b6b', pos: [8.5, 0.35, 4] },
      { kind: 'sphere', args: [0.35], color: '#6bdcff', pos: [9.4, 0.35, 3.4] },
      flower(4, -3, '#ffd45e'), flower(11, -2, '#ff8fb1'), flower(-3, 6, '#fff'),
    ],
    stations: [
      { id: 'pelota', label: '🎾 Pelota', x: 8.5, z: 2.4, need: 'happy', boost: 38, anim: 'dance', msgs: ['🎾 ¡La trae otra vez!', '🐕 Saltos imposibles.', '🏆 ¡Medalla al lanzador!'] },
      { id: 'premios', label: '🦴 Galletas', x: 6, z: 1.6, need: 'hunger', boost: 30, anim: 'eat', msgs: ['🦴 Compartís galletas.', '🍖 "Un premiocito."', '😋 Hace el truco de sentarse.'] },
      { id: 'caseta', label: '🛖 Descanso', x: -8.6, z: 4.6, need: 'energy', boost: 26, anim: 'sit', msgs: ['🛖 Siesta conjunta.', '💤 Ronquiditos peludos.', '🌙 "Hasta mañana, amigo."'] },
    ],
    pets: [
      { id: 'coco', name: 'Coco', color: '#e8b25c', x: 4, z: 1, wander: [[6, 0], [0, 4], [-4, 2], [9, -3]], msgs: ['🐶 ¡Guau!', '🎾 Quiere la pelota.', '🐾 Da vueltas contigo.'] },
      { id: 'nala', name: 'Nala', color: '#a06a3a', x: -2, z: -2, wander: [[-6, -4], [2, 0], [7, 3], [-9, 5]], msgs: ['🐕 ¡Te ladra alegria!', '🦴 Esconde un hueso.', '👅 Te lame la mano.'] },
      { id: 'firu', name: 'Firu', color: '#8a8a9a', x: 10, z: -4, wander: [[-10, 3], [0, 2], [6, 5], [-3, -5]], msgs: ['🐺 Es un cachorro inquieto.', '💨 ¡Corre en círculos!', '🛁 Necesita un baño...'] },
    ],
    spawns: [[-2, 5], [3, 6], [8, 5]],
  },
];
