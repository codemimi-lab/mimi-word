// El "mundo" de Mimi Word: lugares con escena dibujada en SVG (lienzo 480x320)
// y objetos interactivos (hotspots) con los que puedes tocar para jugar.
// Nada de pagos: todos los lugares están abiertos desde el principio.

export interface Hotspot {
  id: string
  x: number
  y: number
  r: number // radio de la zona táctil
  label: string
  msgs: string[]
}

export interface Slot {
  x: number
  y: number
  s: number // escala del busto (que mide 200x200)
}

export interface Location {
  id: string
  name: string
  emoji: string
  blurb: string
  accent: string
  art: string
  hotspots: Hotspot[]
  slots: Slot[]
}

const FLOOR = (color = '#e0b48a') => `<rect x="0" y="232" width="480" height="88" fill="${color}"/>`
export const hotspotMarker = (h: Hotspot) =>
  `<g class="hs" data-id="${h.id}" tabindex="0" role="button" aria-label="${h.label}" style="cursor:pointer">
     <circle cx="${h.x}" cy="${h.y}" r="${h.r}" fill="transparent"/>
     <circle cx="${h.x}" cy="${h.y}" r="9" class="hs-dot" fill="#7c5cff" opacity="0.85"/>
     <circle cx="${h.x}" cy="${h.y}" r="9" fill="none" stroke="#7c5cff" stroke-width="2"><animate attributeName="r" from="9" to="18" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" from="0.8" to="0" dur="1.6s" repeatCount="indefinite"/></circle>
   </g>`

const floorSlots: Slot[] = [
  { x: 120, y: 214, s: 0.86 },
  { x: 240, y: 220, s: 0.92 },
  { x: 360, y: 214, s: 0.86 },
]

export const LOCATIONS: Location[] = [
  {
    id: 'casa',
    name: 'Mi Casa',
    emoji: '🏠',
    blurb: 'El salón para relajarte con tu familia.',
    accent: '#ffb37a',
    art: `
      <rect width="480" height="320" fill="#ffe9d6"/>
      ${FLOOR()}
      <rect x="30" y="40" width="120" height="90" rx="6" fill="#bfe3ff" stroke="#9ccbe8" stroke-width="4"/>
      <line x1="90" y1="40" x2="90" y2="130" stroke="#9ccbe8" stroke-width="4"/>
      <rect x="300" y="150" width="150" height="82" rx="10" fill="#8fd0a0" stroke="#6bb383" stroke-width="4"/>
      <rect x="300" y="130" width="150" height="34" rx="10" fill="#a7dcb8" stroke="#6bb383" stroke-width="4"/>
      <rect x="250" y="60" width="120" height="70" rx="4" fill="#2f2740" stroke="#111" stroke-width="4"/>
      <rect x="262" y="72" width="96" height="46" rx="2" fill="#6bdcff" opacity="0.6"/>
      <ellipse cx="180" cy="270" rx="120" ry="26" fill="#f2c6a0" opacity="0.6"/>`,
    hotspots: [
      { id: 'tv', x: 310, y: 95, r: 40, label: 'Tele', msgs: ['📺 ¡Pum! La tele muestra tu cartoon favorito.', '🍿 La peli está en su mejor escena.', '🔊 Sube el volumen, que empieza lo bueno.'] },
      { id: 'sofa', x: 375, y: 190, r: 40, label: 'Sofá', msgs: ['🛋️ Te tumbas en el sofá... qué blandito.', '😴 ¡Siesta exprés!', '🐈 Un gato aparece y se hace un ovillo contigo.'] },
      { id: 'ventana', x: 90, y: 85, r: 34, label: 'Ventana', msgs: ['🌤️ Afuera brilla el sol.', '🌈 ¡Un arcoíris al fondo del jardín!', '🕊️ Pasan unos pajaritos cantando.'] },
      { id: 'tapete', x: 180, y: 272, r: 30, label: 'Alfombra', msgs: ['🧎 Bailas sobre la alfombra.', '🎮 ¡Hora de videojuegos en el suelo!', '🐶 Ruedas por la alfombra de puro feliz.'] },
    ],
    slots: floorSlots,
  },
  {
    id: 'parque',
    name: 'Parque',
    emoji: '🌳',
    blurb: 'Columpios, árboles y mucho aire libre.',
    accent: '#8fd0a0',
    art: `
      <defs><linearGradient id="park-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#e8f7ff"/></linearGradient></defs>
      <rect width="480" height="320" fill="url(#park-sky)"/>
      <rect x="0" y="230" width="480" height="90" fill="#93d47f"/>
      <circle cx="410" cy="60" r="34" fill="#ffd45e"/>
      <rect x="70" y="150" width="20" height="90" fill="#a06a3a"/>
      <circle cx="80" cy="130" r="52" fill="#5fb86b"/>
      <rect x="300" y="150" width="12" height="90" fill="#c7c7c7"/>
      <rect x="410" y="150" width="12" height="90" fill="#c7c7c7"/>
      <rect x="290" y="150" width="140" height="10" rx="5" fill="#e07a5f"/>
      <line x1="330" y1="160" x2="330" y2="210" stroke="#888" stroke-width="3"/>
      <line x1="390" y1="160" x2="390" y2="210" stroke="#888" stroke-width="3"/>
      <rect x="312" y="210" width="36" height="12" rx="4" fill="#5a8bd8"/>
      <rect x="372" y="210" width="36" height="12" rx="4" fill="#e0b48a"/>
      <rect x="180" y="200" width="90" height="12" rx="4" fill="#b5793f"/>
      <rect x="186" y="212" width="10" height="30" fill="#8a5a2c"/>
      <rect x="254" y="212" width="10" height="30" fill="#8a5a2c"/>`,
    hotspots: [
      { id: 'columpio', x: 350, y: 210, r: 34, label: 'Columpio', msgs: ['🎠 ¡Yujuuu! Te columpias muy alto.', '😆 El viento te despeina.', '🚀 Cuentas 10 empujones de récord.'] },
      { id: 'arbol', x: 80, y: 130, r: 40, label: 'Árbol', msgs: ['🐿️ Una ardiz guarda una bellota aquí.', '🍃 Mueves las hojas y cae una lluvia verde.', '🪜 Te subes a mirar el parque desde arriba.'] },
      { id: 'banco', x: 225, y: 206, r: 30, label: 'Banco', msgs: ['🪑 Descansas un ratito en el banco.', '🎵 Suena música de fondo.', '🍦 Llega un heladero con el carrito.'] },
      { id: 'sol', x: 410, y: 60, r: 26, label: 'Sol', msgs: ['☀️ ¡Qué calorcito tan rico!', '🧴 No olvides la crema solar.', '🌞 Te pones las gafas de sol.'] },
    ],
    slots: [
      { x: 150, y: 210, s: 0.82 },
      { x: 240, y: 248, s: 0.92 },
      { x: 430, y: 224, s: 0.82 },
    ],
  },
  {
    id: 'playa',
    name: 'Playa',
    emoji: '🏖️',
    blurb: 'Sol, mar y arena para construir castillos.',
    accent: '#6bdcff',
    art: `
      <defs><linearGradient id="sea-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa8e0"/><stop offset="1" stop-color="#2f7fbf"/></linearGradient></defs>
      <rect width="480" height="320" fill="#bfeaff"/>
      <circle cx="70" cy="70" r="40" fill="#ffd45e"/>
      <rect x="0" y="180" width="480" height="70" fill="url(#sea-g)"/>
      <rect x="0" y="248" width="480" height="72" fill="#f7e3a1"/>
      <path d="M400 248 Q410 170 470 160 Q430 190 420 248 Z" fill="#5fb86b"/>
      <rect x="404" y="180" width="14" height="70" fill="#a06a3a" rx="6"/>
      <path d="M400 120 Q440 100 470 130 Q440 122 415 140 Z" fill="#ff8a5c"/>
      <circle cx="250" cy="288" r="16" fill="#fff" stroke="#e07a5f" stroke-width="4"/>`,
    hotspots: [
      { id: 'mar', x: 200, y: 215, r: 40, label: 'Mar', msgs: ['🌊 ¡Una ola te salpica!', '🏊 Nadas hasta la boya.', '🐠 Ves un pececillo de colores.'] },
      { id: 'arena', x: 120, y: 288, r: 34, label: 'Arena', msgs: ['🏰 Construyes un castillo de arena.', '🐚 Encuentras una concha bonita.', '🦀 Un cangrejo te hace cosquillas.'] },
      { id: 'pelota', x: 250, y: 288, r: 24, label: 'Pelota', msgs: ['⚽ Chutas la pelota por la orilla.', '🤾 Juegas a la pala con tu familia.', '🎈 La pelota rueda hasta el mar.'] },
      { id: 'palmera', x: 420, y: 160, r: 30, label: 'Palmera', msgs: ['🥥 Cae un coco de la palmera.', '🌴 Te refugias a la sombra.', '🦜 Un lorito saludar desde arriba.'] },
    ],
    slots: [
      { x: 130, y: 250, s: 0.82 },
      { x: 250, y: 250, s: 0.9 },
      { x: 360, y: 250, s: 0.82 },
    ],
  },
  {
    id: 'colegio',
    name: 'Colegio',
    emoji: '🎒',
    blurb: 'Clases, recreo y amigos para jugar.',
    accent: '#f5b942',
    art: `
      <rect width="480" height="320" fill="#fff2d6"/>
      ${FLOOR('#c9d6e8')}
      <rect x="40" y="40" width="260" height="140" rx="6" fill="#3f7d5a" stroke="#2c5c42" stroke-width="6"/>
      <text x="170" y="120" font-size="34" text-anchor="middle" fill="#fff" font-family="system-ui" opacity="0.9">ABC</text>
      <circle cx="360" cy="80" r="26" fill="#fff" stroke="#333" stroke-width="4"/>
      <line x1="360" y1="80" x2="360" y2="62" stroke="#333" stroke-width="4"/>
      <line x1="360" y1="80" x2="374" y2="86" stroke="#333" stroke-width="3"/>
      <rect x="320" y="180" width="120" height="16" rx="4" fill="#b5793f"/>
      <rect x="330" y="196" width="10" height="46" fill="#8a5a2c"/>
      <rect x="420" y="196" width="10" height="46" fill="#8a5a2c"/>
      <rect x="330" y="150" width="60" height="34" rx="3" fill="#ff8a5c" transform="rotate(-6 360 167)"/>`,
    hotspots: [
      { id: 'pizarra', x: 170, y: 110, r: 40, label: 'Pizarra', msgs: ['✏️ Dibujas un sol sonriente en la pizarra.', '📐 Resuelves la ecuación imposible.', '🧽 Borras todo: ¡tocan las manualidades!'] },
      { id: 'reloj', x: 360, y: 80, r: 24, label: 'Reloj', msgs: ['🔔 ¡Ding! Es la hora del recreo.', '⏰ Todavía quedan 5 minutos...', '🏃 Sales corriendo al patio.'] },
      { id: 'mochila', x: 360, y: 167, r: 26, label: 'Mochila', msgs: ['📚 Sacas tu cuento favorito.', '🥪 ¡Hora del bocadillo!', '🎨 Dentro tienes pinturas de colores.'] },
      { id: 'mesa', x: 200, y: 240, r: 30, label: 'Pupitre', msgs: ['🧩 Haces un puzle con tu amigo.', '🖍️ Colorea una galaxia entera.', '🤝 Organizáis un juego nuevo.'] },
    ],
    slots: [
      { x: 130, y: 210, s: 0.82 },
      { x: 250, y: 214, s: 0.9 },
      { x: 380, y: 250, s: 0.8 },
    ],
  },
  {
    id: 'pelu',
    name: 'Estudio de Estilos',
    emoji: '💇',
    blurb: 'Cambia el look de tus avatares como quieras.',
    accent: '#ff8fb1',
    art: `
      <rect width="480" height="320" fill="#ffe4ef"/>
      ${FLOOR('#e9c3d6')}
      <rect x="60" y="50" width="150" height="150" rx="70" fill="#d6f0ff" stroke="#fff" stroke-width="10"/>
      <rect x="300" y="150" width="120" height="90" rx="16" fill="#b18cff" stroke="#8f6ce0" stroke-width="6"/>
      <rect x="316" y="110" width="88" height="60" rx="16" fill="#c9a8ff"/>
      <rect x="270" y="230" width="180" height="14" rx="6" fill="#8f6ce0"/>
      <rect x="250" y="60" width="60" height="90" rx="8" fill="#f4f5f8" stroke="#d9d4ea" stroke-width="4"/>
      <circle cx="265" cy="80" r="6" fill="#ff6b8a"/><circle cx="285" cy="80" r="6" fill="#6bdcff"/><circle cx="305" cy="80" r="6" fill="#ffd45e"/>`,
    hotspots: [
      { id: 'espejo', x: 135, y: 125, r: 40, label: 'Espejo', msgs: ['🪞 Te miras y te ves genial.', '✨ Brillas más que nunca.', '📸 Pose para la foto del espejo.'] },
      { id: 'silla', x: 360, y: 180, r: 34, label: 'Silla de pelu', msgs: ['💇 ¡Corte nuevo! Te ves precioso.', '🎨 Te pintan una mecha de color.', '🌀 Rizos... o melena lisa, ¡tú eliges!'] },
      { id: 'tintes', x: 280, y: 90, r: 26, label: 'Tintes', msgs: ['🌈 Eliges un rosa chicle atrevido.', '💜 Un morado mágico, ¡genial!', '🩵 Azul cielo, qué fresquita.'] },
      { id: 'lavado', x: 130, y: 260, r: 30, label: 'Lavado', msgs: ['🫧 Te lavan el pelo con mucha espuma.', '💆 Masaje capilar relajante.', '🌸 Hueles a fresas.'] },
    ],
    slots: [
      { x: 120, y: 214, s: 0.86 },
      { x: 250, y: 220, s: 0.92 },
      { x: 410, y: 214, s: 0.82 },
    ],
  },
]

export function locationById(id: string): Location | undefined {
  return LOCATIONS.find((l) => l.id === id)
}
