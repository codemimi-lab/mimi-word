// Motor de avatares de Mimi World — personajes enteros estilo chibi.
// Lienzo 200x240 (los pies pisan en y=240, el centro de la cabeza está en y≈70).
// Capas: fondo -> cuerpo(piel) -> ropa -> boca -> ojos -> pelo -> extras.

export type CategoryId =
  | 'skin'
  | 'hair'
  | 'eyes'
  | 'mouth'
  | 'clothes'
  | 'accessory'
  | 'bg'

export interface Piece {
  id: string
  name: string
  color?: string
  svg?: (uid: string) => string
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'skin', label: 'Piel' },
  { id: 'hair', label: 'Pelo' },
  { id: 'eyes', label: 'Ojos' },
  { id: 'mouth', label: 'Boca' },
  { id: 'clothes', label: 'Ropa' },
  { id: 'accessory', label: 'Extras' },
  { id: 'bg', label: 'Fondo' },
]

const LINE = '#3a2f4a'
const DARK = '#2f2740'

// Ojos y boca "oficiales" (los usan también las escenas para los párpados).
export const FACE = { eyeL: 82, eyeR: 118, eyeY: 70, mouthY: 92 }

function star(cx: number, cy: number, r: number): string {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45
    const a = (Math.PI / 5) * i - Math.PI / 2
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`)
  }
  return pts.join(' ')
}

// Capa base del cuerpo: brazos y piernas como cápsulas con contorno.
// Truco: mismo trazo dos veces (grueso oscuro debajo, color encima).
function limb(d: string, c: string, w: number): string {
  return `<path d="${d}" fill="none" stroke="${LINE}" stroke-width="${w + 6}" stroke-linecap="round"/>
          <path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`
}

const ARM_L = 'M66 128 Q50 148 47 166'
const ARM_R = 'M134 128 Q150 148 153 166'
// Version corta del brazo: termina por encima de la muñeca (para mangas largas)
const SLEEVE_L = 'M66 128 Q52 145 50 156'
const SLEEVE_R = 'M134 128 Q148 145 150 156'
const LEG_L = 'M87 178 L84 214'
const LEG_R = 'M113 178 L116 214'

const CAP =
  'M55 78 Q52 24 100 22 Q148 24 145 78 Q142 52 124 48 Q122 36 100 34 Q78 36 76 48 Q58 52 55 78 Z'

const TORSO = 'M72 120 Q100 112 128 120 L130 172 Q100 182 70 172 Z'

function skinLayer(c: string): string {
  return `
    ${limb(ARM_L, c, 12)}${limb(ARM_R, c, 12)}
    ${limb(LEG_L, c, 14)}${limb(LEG_R, c, 14)}
    <circle cx="46" cy="168" r="8" fill="${c}" stroke="${LINE}" stroke-width="3"/>
    <circle cx="154" cy="168" r="8" fill="${c}" stroke="${LINE}" stroke-width="3"/>
    <ellipse cx="80" cy="221" rx="13" ry="8" fill="#fff" stroke="${LINE}" stroke-width="3"/>
    <ellipse cx="120" cy="221" rx="13" ry="8" fill="#fff" stroke="${LINE}" stroke-width="3"/>
    <rect x="72" y="116" width="56" height="62" rx="16" fill="${c}" stroke="${LINE}" stroke-width="3"/>
    <rect x="94" y="100" width="12" height="18" fill="${c}" stroke="${LINE}" stroke-width="3"/>
    <circle cx="56" cy="76" r="7" fill="${c}" stroke="${LINE}" stroke-width="3"/>
    <circle cx="144" cy="76" r="7" fill="${c}" stroke="${LINE}" stroke-width="3"/>
    <ellipse cx="100" cy="70" rx="46" ry="44" fill="${c}" stroke="${LINE}" stroke-width="3.5"/>
    <circle cx="76" cy="86" r="7" fill="#ff9d9d" opacity="0.35"/>
    <circle cx="124" cy="86" r="7" fill="#ff9d9d" opacity="0.35"/>`
}

export const PIECES: Record<CategoryId, Piece[]> = {
  skin: [
    { id: 'claro', name: 'Claro', color: '#ffd9b3' },
    { id: 'moreno', name: 'Moreno', color: '#e6b17e' },
    { id: 'oscura', name: 'Oscura', color: '#9b6a45' },
    { id: 'verde', name: 'Alien', color: '#a9e5a0' },
    { id: 'azul', name: 'Azul', color: '#9fc7f0' },
    { id: 'robot', name: 'Robot', color: '#d8dbe8' },
  ],
  hair: [
    { id: 'castano', name: 'Castano', svg: () => `<path d="${CAP}" fill="#7a5230" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
    { id: 'negro', name: 'Negro recto', svg: () => `
      <path d="M55 70 Q48 108 60 118 Q67 108 64 74 Z" fill="#2f2a3a" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M145 70 Q152 108 140 118 Q133 108 136 74 Z" fill="#2f2a3a" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="${CAP}" fill="#2f2a3a" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
    { id: 'rubio', name: 'Rubio', svg: () => `<path d="${CAP}" fill="#e9c46a" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
    { id: 'rojo', name: 'Rojizo', svg: () => `
      <path d="${CAP}" fill="#c96a3b" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M145 66 Q156 92 148 112 Q140 100 138 74 Z" fill="#c96a3b" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
    { id: 'rizos', name: 'Rizado', svg: () => {
      const c = '#4a3122'
      const bumps = [[62, 52], [78, 34], [100, 28], [122, 34], [138, 52], [146, 74], [54, 74]]
      return `<path d="${CAP}" fill="${c}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` +
        bumps.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${c}" stroke="${LINE}" stroke-width="3"/>`).join('')
    } },
    { id: 'coleta', name: 'Coleta', svg: () => `
      <path d="M143 52 Q170 62 164 92 Q160 114 146 120 Q156 90 140 70 Z" fill="#8a4b2f" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="${CAP}" fill="#8a4b2f" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="146" cy="58" r="5" fill="#ff8fa3" stroke="${LINE}" stroke-width="2.5"/>` },
    { id: 'morado', name: 'Melena morada', svg: () => `
      <path d="M55 66 Q44 134 62 140 Q72 104 64 72 Z" fill="#9d5bd2" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M145 66 Q156 134 138 140 Q128 104 136 72 Z" fill="#9d5bd2" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="${CAP}" fill="#9d5bd2" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
    { id: 'melarosa', name: 'Melena rosa', svg: () => `
      <path d="M55 66 Q44 134 62 140 Q72 104 64 72 Z" fill="#ff8fb1" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M145 66 Q156 134 138 140 Q128 104 136 72 Z" fill="#ff8fb1" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="${CAP}" fill="#ff8fb1" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
  ],
  eyes: [
    { id: 'normal', name: 'Normales', svg: () => `
      <ellipse cx="82" cy="70" rx="8.5" ry="9.5" fill="#fff" stroke="${LINE}" stroke-width="2.5"/>
      <ellipse cx="118" cy="70" rx="8.5" ry="9.5" fill="#fff" stroke="${LINE}" stroke-width="2.5"/>
      <circle cx="83" cy="72" r="4.6" fill="${DARK}"/><circle cx="117" cy="72" r="4.6" fill="${DARK}"/>
      <circle cx="85" cy="70" r="1.6" fill="#fff"/><circle cx="119" cy="70" r="1.6" fill="#fff"/>` },
    { id: 'feliz', name: 'Felices', svg: () => `
      <path d="M74 72 Q82 61 90 72" fill="none" stroke="${LINE}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M110 72 Q118 61 126 72" fill="none" stroke="${LINE}" stroke-width="4.5" stroke-linecap="round"/>` },
    { id: 'guino', name: 'Guiño', svg: () => `
      <ellipse cx="82" cy="70" rx="8.5" ry="9.5" fill="#fff" stroke="${LINE}" stroke-width="2.5"/>
      <circle cx="83" cy="72" r="4.6" fill="${DARK}"/>
      <path d="M110 72 Q118 61 126 72" fill="none" stroke="${LINE}" stroke-width="4.5" stroke-linecap="round"/>` },
    { id: 'estrella', name: 'Estrella', svg: () => `
      <polygon points="${star(82, 70, 10)}" fill="#ffd45e" stroke="${LINE}" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="${star(118, 70, 10)}" fill="#ffd45e" stroke="${LINE}" stroke-width="2.5" stroke-linejoin="round"/>` },
    { id: 'sueno', name: 'Con sueño', svg: () => `
      <path d="M74 68 Q82 76 90 68" fill="none" stroke="${LINE}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M110 68 Q118 76 126 68" fill="none" stroke="${LINE}" stroke-width="4.5" stroke-linecap="round"/>
      <text x="150" y="42" font-size="16" fill="${LINE}" font-family="system-ui" font-weight="700">z</text>
      <text x="162" y="30" font-size="11" fill="${LINE}" font-family="system-ui" font-weight="700">z</text>` },
  ],
  mouth: [
    { id: 'sonrisa', name: 'Sonrisa', svg: () => `<path d="M88 90 Q100 102 112 90" fill="none" stroke="${LINE}" stroke-width="4.5" stroke-linecap="round"/>` },
    { id: 'abierto', name: 'Abierta', svg: () => `<path d="M92 88 Q100 86 108 88 Q106 104 100 104 Q94 104 92 88 Z" fill="${DARK}" stroke="${LINE}" stroke-width="2.5"/><path d="M96 98 Q100 95 104 98 Q102 103 100 103 Q98 103 96 98 Z" fill="#ff8fa3"/>` },
    { id: 'boca', name: 'Oh', svg: () => `<ellipse cx="100" cy="95" rx="7" ry="9" fill="${DARK}" stroke="${LINE}" stroke-width="2.5"/>` },
    { id: 'lengua', name: 'Lengüeta', svg: () => `<path d="M88 90 Q100 99 112 90" fill="none" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/><path d="M95 94 Q100 92 105 94 L104 110 Q100 114 96 110 Z" fill="#ff8fa3" stroke="${LINE}" stroke-width="2.5" stroke-linejoin="round"/>` },
    { id: 'dientes', name: 'Dientes', svg: () => `<path d="M88 90 Q100 104 112 90 Q100 97 88 90 Z" fill="#fff" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
  ],
  clothes: [
    {
      id: 'camiseta', name: 'Camiseta', svg: () => `
        <path d="M66 126 Q57 138 54 148" fill="none" stroke="${LINE}" stroke-width="17" stroke-linecap="round"/>
        <path d="M134 126 Q143 138 146 148" fill="none" stroke="${LINE}" stroke-width="17" stroke-linecap="round"/>
        <path d="${TORSO}" fill="#f4f5f8" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M66 126 Q57 138 54 148" fill="none" stroke="#f4f5f8" stroke-width="11" stroke-linecap="round"/>
        <path d="M134 126 Q143 138 146 148" fill="none" stroke="#f4f5f8" stroke-width="11" stroke-linecap="round"/>
        <path d="M90 116 Q100 122 110 116" fill="none" stroke="${LINE}" stroke-width="3"/>`,
    },
    {
      id: 'sudadera', name: 'Sudadera', svg: () => `
        ${limbSleeve(SLEEVE_L, '#8f6ce0', '#b18cff')}${limbSleeve(SLEEVE_R, '#8f6ce0', '#b18cff')}
        <path d="${TORSO}" fill="#b18cff" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M82 118 Q100 130 118 118 Q112 112 100 113 Q88 112 82 118 Z" fill="#8f6ce0" stroke="${LINE}" stroke-width="3"/>
        <rect x="86" y="150" width="28" height="15" rx="6" fill="#9d7ce8" stroke="${LINE}" stroke-width="2.5"/>
        <path d="M96 132 L96 142 M104 132 L104 142" stroke="${LINE}" stroke-width="2.5" stroke-linecap="round"/>`,
    },
    {
      id: 'vestido', name: 'Vestido lunares', svg: () => `
        <path d="M66 126 Q57 136 54 146" fill="none" stroke="${LINE}" stroke-width="17" stroke-linecap="round"/>
        <path d="M134 126 Q143 136 146 146" fill="none" stroke="${LINE}" stroke-width="17" stroke-linecap="round"/>
        <path d="M74 120 Q100 112 126 120 L142 190 Q100 202 58 190 Z" fill="#ff9ec4" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M66 126 Q57 136 54 146" fill="none" stroke="#ff9ec4" stroke-width="11" stroke-linecap="round"/>
        <path d="M134 126 Q143 136 146 146" fill="none" stroke="#ff9ec4" stroke-width="11" stroke-linecap="round"/>
        <circle cx="84" cy="172" r="4" fill="#fff" opacity="0.85"/>
        <circle cx="108" cy="182" r="4" fill="#fff" opacity="0.85"/>
        <circle cx="128" cy="164" r="4" fill="#fff" opacity="0.85"/>
        <path d="M90 116 Q100 122 110 116" fill="none" stroke="${LINE}" stroke-width="3"/>`,
    },
    {
      id: 'uniforme', name: 'Uniforme', svg: () => `
        ${limbSleeve(SLEEVE_L, '#345fb8', '#3f6fd8')}${limbSleeve(SLEEVE_R, '#345fb8', '#3f6fd8')}
        <path d="${TORSO}" fill="#3f6fd8" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M88 116 L100 138 L112 116 Q100 110 88 116 Z" fill="#fff" stroke="${LINE}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M96 124 L100 120 L104 124 L102 144 L100 148 L98 144 Z" fill="#d8505f" stroke="${LINE}" stroke-width="2" stroke-linejoin="round"/>`,
    },
    {
      id: 'chaqueta', name: 'Chaqueta', svg: () => `
        <path d="${TORSO}" fill="#f4f5f8" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/>
        ${limbSleeve(SLEEVE_L, '#3d3b58', '#4c4a6b')}${limbSleeve(SLEEVE_R, '#3d3b58', '#4c4a6b')}
        <path d="M72 120 Q86 114 96 120 L96 176 Q82 180 70 174 Z" fill="#4c4a6b" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M128 120 Q114 114 104 120 L104 176 Q118 180 130 174 Z" fill="#4c4a6b" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>`,
    },
    {
      id: 'estrella', name: 'Camiseta estrella', svg: () => `
        <path d="M66 126 Q57 138 54 148" fill="none" stroke="${LINE}" stroke-width="17" stroke-linecap="round"/>
        <path d="M134 126 Q143 138 146 148" fill="none" stroke="${LINE}" stroke-width="17" stroke-linecap="round"/>
        <path d="${TORSO}" fill="#ff6b6b" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M66 126 Q57 138 54 148" fill="none" stroke="#ff6b6b" stroke-width="11" stroke-linecap="round"/>
        <path d="M134 126 Q143 138 146 148" fill="none" stroke="#ff6b6b" stroke-width="11" stroke-linecap="round"/>
        <polygon points="${star(100, 148, 14)}" fill="#ffd45e" stroke="${LINE}" stroke-width="2.5" stroke-linejoin="round"/>`,
    },
    {
      id: 'vaqueros', name: 'Jeans y camiseta', svg: () => `
        <path d="M87 178 L84 214" fill="none" stroke="${LINE}" stroke-width="21" stroke-linecap="round"/>
        <path d="M113 178 L116 214" fill="none" stroke="${LINE}" stroke-width="21" stroke-linecap="round"/>
        <path d="M87 178 L84 214" fill="none" stroke="#4a76bd" stroke-width="15" stroke-linecap="round"/>
        <path d="M113 178 L116 214" fill="none" stroke="#4a76bd" stroke-width="15" stroke-linecap="round"/>
        <path d="${TORSO}" fill="#f4f5f8" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="72" y="164" width="56" height="10" rx="3" fill="#4a76bd" stroke="${LINE}" stroke-width="3"/>
        <circle cx="100" cy="169" r="2.2" fill="#ffd45e"/>`,
    },
    {
      id: 'chandal', name: 'Chándal', svg: () => `
        <path d="M87 178 L84 214" fill="none" stroke="${LINE}" stroke-width="21" stroke-linecap="round"/>
        <path d="M113 178 L116 214" fill="none" stroke="${LINE}" stroke-width="21" stroke-linecap="round"/>
        <path d="M87 178 L84 214" fill="none" stroke="#3a3a44" stroke-width="15" stroke-linecap="round"/>
        <path d="M113 178 L116 214" fill="none" stroke="#3a3a44" stroke-width="15" stroke-linecap="round"/>
        <path d="M87 180 L85 212" fill="none" stroke="#8ae08a" stroke-width="3"/>
        <path d="M113 180 L115 212" fill="none" stroke="#8ae08a" stroke-width="3"/>
        <path d="${TORSO}" fill="#3a3a44" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/>
        <line x1="100" y1="114" x2="100" y2="174" stroke="#8ae08a" stroke-width="4"/>`,
    },
    {
      id: 'pijama', name: 'Pijama', svg: () => `
        <path d="M87 178 L84 214" fill="none" stroke="${LINE}" stroke-width="21" stroke-linecap="round"/>
        <path d="M113 178 L116 214" fill="none" stroke="${LINE}" stroke-width="21" stroke-linecap="round"/>
        <path d="M87 178 L84 214" fill="none" stroke="#7fa8d8" stroke-width="15" stroke-linecap="round"/>
        <path d="M113 178 L116 214" fill="none" stroke="#7fa8d8" stroke-width="15" stroke-linecap="round"/>
        <path d="${TORSO}" fill="#a8c8f0" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="88" cy="130" r="3" fill="#fff" opacity="0.85"/>
        <circle cx="112" cy="150" r="3" fill="#fff" opacity="0.85"/>
        <circle cx="98" cy="166" r="3" fill="#fff" opacity="0.85"/>`,
    },
    {
      id: 'abrigo', name: 'Abrigo de otoño', svg: () => `
        <path d="M87 178 L84 214" fill="none" stroke="${LINE}" stroke-width="21" stroke-linecap="round"/>
        <path d="M113 178 L116 214" fill="none" stroke="${LINE}" stroke-width="21" stroke-linecap="round"/>
        <path d="M87 178 L84 214" fill="none" stroke="#5a5a72" stroke-width="15" stroke-linecap="round"/>
        <path d="M113 178 L116 214" fill="none" stroke="#5a5a72" stroke-width="15" stroke-linecap="round"/>
        <path d="M72 120 Q100 112 128 120 L132 186 Q100 196 68 186 Z" fill="#ff8a3c" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/>
        <line x1="100" y1="116" x2="100" y2="190" stroke="${LINE}" stroke-width="3"/>
        <circle cx="96" cy="140" r="2.6" fill="#ffd45e" stroke="${LINE}" stroke-width="1.5"/>
        <circle cx="96" cy="160" r="2.6" fill="#ffd45e" stroke="${LINE}" stroke-width="1.5"/>`,
    },
  ],
  accessory: [
    { id: 'ninguno', name: 'Ninguno', svg: () => '' },
    {
      id: 'gafas', name: 'Gafas', svg: () => `
        <g fill="none" stroke="${LINE}" stroke-width="3.5">
          <circle cx="82" cy="70" r="13" fill="#9fc7f0" fill-opacity="0.25"/>
          <circle cx="118" cy="70" r="13" fill="#9fc7f0" fill-opacity="0.25"/>
          <path d="M95 70 h10"/><path d="M69 67 L56 63"/><path d="M131 67 L144 63"/>
        </g>`,
    },
    {
      id: 'lazo', name: 'Lazo', svg: () => `
        <path d="M97 20 L76 8 Q70 18 76 30 Z" fill="#ff8fb1" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M103 20 L124 8 Q130 18 124 30 Z" fill="#ff8fb1" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="100" cy="20" r="6" fill="#ff6b8a" stroke="${LINE}" stroke-width="2.5"/>`,
    },
    {
      id: 'corona', name: 'Corona', svg: () => `
        <path d="M66 36 L66 12 L82 26 L100 6 L118 26 L134 12 L134 36 Z" fill="#ffd45e" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="84" cy="31" r="3" fill="#ff6b8a"/><circle cx="100" cy="29" r="3" fill="#6bc2ff"/><circle cx="116" cy="31" r="3" fill="#8ae08a"/>`,
    },
    {
      id: 'visera', name: 'Visera', svg: () => `
        <path d="M56 46 Q100 8 144 46 Q100 28 56 46 Z" fill="#6bdcff" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>`,
    },
    {
      id: 'pecas', name: 'Pecas', svg: () => `
        <g fill="#a05a2c" opacity="0.55">
          <circle cx="72" cy="82" r="2"/><circle cx="79" cy="88" r="2"/><circle cx="86" cy="81" r="2"/>
          <circle cx="114" cy="81" r="2"/><circle cx="121" cy="88" r="2"/><circle cx="128" cy="82" r="2"/>
        </g>`,
    },
    {
      id: 'capa', name: 'Capa de héroe', svg: () => `
        <path d="M70 118 Q40 170 48 210 L100 186 L152 210 Q160 170 130 118 Q100 108 70 118 Z" fill="#d8505f" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round" opacity="0.95"/>
        <path d="M78 118 Q100 128 122 118" fill="none" stroke="${LINE}" stroke-width="3"/>`,
    },
    {
      id: 'gorro', name: 'Gorro de punto', svg: () => `
        <path d="M52 54 Q100 2 148 54 Q100 30 52 54 Z" fill="#e8555f" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M52 54 Q100 34 148 54 Q100 62 52 54 Z" fill="#c9414b" stroke="${LINE}" stroke-width="3"/>
        <circle cx="100" cy="16" r="8" fill="#fff" stroke="${LINE}" stroke-width="3"/>`,
    },
    {
      id: 'bufanda', name: 'Bufanda', svg: () => `
        <path d="M70 114 Q100 128 130 114 L130 126 Q100 142 70 126 Z" fill="#8ae08a" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="114" y="124" width="14" height="34" rx="5" fill="#6fce6f" stroke="${LINE}" stroke-width="3" transform="rotate(6 121 141)"/>
        <line x1="70" y1="120" x2="130" y2="120" stroke="#5fae5f" stroke-width="3"/>`,
    },
    {
      id: 'mochila', name: 'Mochila', svg: () => `
        <rect x="66" y="120" width="14" height="44" rx="6" fill="#5a8bd8" stroke="${LINE}" stroke-width="3"/>
        <rect x="120" y="120" width="14" height="44" rx="6" fill="#5a8bd8" stroke="${LINE}" stroke-width="3"/>
        <rect x="66" y="120" width="14" height="10" rx="4" fill="#4a76bd"/>
        <rect x="120" y="120" width="14" height="10" rx="4" fill="#4a76bd"/>`,
    },
    {
      id: 'gorroenf', name: 'Gorro enfermera', svg: () => `
        <path d="M74 36 L100 22 L126 36 L124 46 L76 46 Z" fill="#fffdf6" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="97" y="30" width="6" height="12" rx="1.5" fill="#ff5c5c"/>
        <rect x="94" y="33" width="12" height="6" rx="1.5" fill="#ff5c5c"/>`,
    },
  ],
  bg: [
    { id: 'lila', name: 'Lila', svg: () => `<rect width="200" height="240" fill="#efe6ff"/>` },
    { id: 'rosa', name: 'Rosa', svg: () => `<rect width="200" height="240" fill="#ffd9ea"/>` },
    { id: 'menta', name: 'Menta', svg: () => `<rect width="200" height="240" fill="#d6f5e3"/>` },
    { id: 'cielo', name: 'Cielo', svg: () => `<rect width="200" height="240" fill="#cfeaff"/><circle cx="40" cy="44" r="16" fill="#fff" opacity="0.8"/><circle cx="62" cy="52" r="12" fill="#fff" opacity="0.8"/>` },
    { id: 'noche', name: 'Noche', svg: () => `<rect width="200" height="240" fill="#33315e"/><circle cx="150" cy="50" r="17" fill="#f4f0c0"/><circle cx="60" cy="70" r="2" fill="#fff"/><circle cx="110" cy="46" r="1.6" fill="#fff"/><circle cx="44" cy="140" r="1.8" fill="#fff"/><circle cx="168" cy="180" r="1.8" fill="#fff"/>` },
  ],
}

// Manga larga: contorno + relleno de tela sobre el brazo.
function limbSleeve(d: string, outline: string, color: string): string {
  return `<path d="${d}" fill="none" stroke="${outline}" stroke-width="18" stroke-linecap="round"/>
          <path d="${d}" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round"/>`
}

export const DEFAULT_EQUIPPED: Record<CategoryId, string> = {
  skin: 'claro',
  hair: 'castano',
  eyes: 'normal',
  mouth: 'sonrisa',
  clothes: 'camiseta',
  accessory: 'ninguno',
  bg: 'lila',
}

const ORDER: CategoryId[] = ['skin', 'clothes', 'mouth', 'eyes', 'hair', 'accessory']

let seq = 0
export function newUid(): string {
  seq += 1
  return `av${seq}`
}

export function getPiece(cat: CategoryId, id: string | undefined): Piece {
  const list = PIECES[cat]
  return list.find((p) => p.id === id) ?? list[0]
}

// Interior del personaje listo para incrustar en una escena (sin fondo).
export function avatarInner(parts: Record<string, string>, uid: string, includeBg = false): string {
  const skin = getPiece('skin', parts.skin)
  const cats: CategoryId[] = includeBg ? ['bg', ...ORDER] : ORDER
  return cats.map((cat) => {
    if (cat === 'skin') return skinLayer(skin.color ?? '#ffd9b3')
    const p = getPiece(cat, parts[cat])
    return p.svg ? p.svg(uid) : ''
  }).join('')
}

// SVG completo para tarjetas y ficha (200x240).
export function avatarSVG(parts: Record<string, string>, label = 'Avatar'): string {
  const uid = newUid()
  return `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" class="avatar-svg" role="img" aria-label="${label}">${avatarInner(parts, uid, true)}</svg>`
}
