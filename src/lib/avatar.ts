// Motor de avatares de Mimi Word.
// Cada avatar se dibuja apilando capas SVG en un lienzo de 200x200:
//   fondo -> ropa -> piel -> boca -> ojos -> pelo -> extras
// Devolvemos el interior (<g>) para poder incrustarlo dentro de una escena,
// y también una versión completa (<svg>) para tarjetas sueltas.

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

// --- helpers ---
function star(cx: number, cy: number, r: number): string {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45
    const a = (Math.PI / 5) * i - Math.PI / 2
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`)
  }
  return pts.join(' ')
}

const CAP =
  'M45 92 Q45 36 100 34 Q155 36 155 92 Q155 68 140 62 Q142 52 128 52 Q128 42 112 46 Q108 38 96 44 Q82 38 80 50 Q66 50 68 60 Q52 66 45 92 Z'
const BODY =
  'M26 200 Q26 162 62 156 Q82 172 100 172 Q118 172 138 156 Q174 162 174 200 Z'

function skinLayer(c: string): string {
  return `
    <ellipse cx="46" cy="98" rx="9" ry="12" fill="${c}" stroke="${LINE}" stroke-width="3.5"/>
    <ellipse cx="154" cy="98" rx="9" ry="12" fill="${c}" stroke="${LINE}" stroke-width="3.5"/>
    <rect x="91" y="140" width="18" height="26" rx="8" fill="${c}" stroke="${LINE}" stroke-width="3.5"/>
    <ellipse cx="100" cy="92" rx="54" ry="58" fill="${c}" stroke="${LINE}" stroke-width="3.5"/>
    <circle cx="70" cy="108" r="8" fill="#ff9d9d" opacity="0.35"/>
    <circle cx="130" cy="108" r="8" fill="#ff9d9d" opacity="0.35"/>`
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
      <path d="${CAP}" fill="#2f2a3a" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M46 84 Q42 120 50 134 Q57 126 56 88 Z" fill="#2f2a3a" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M154 84 Q158 120 150 134 Q143 126 144 88 Z" fill="#2f2a3a" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
    { id: 'rubio', name: 'Rubio', svg: () => `<path d="${CAP}" fill="#e9c46a" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
    { id: 'rojo', name: 'Rojizo', svg: () => `<path d="${CAP}" fill="#c96a3b" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
    { id: 'rizos', name: 'Rizado', svg: () => {
      const c = '#4a3122'
      const bumps = [[58, 66], [74, 48], [100, 40], [126, 48], [142, 66], [150, 88], [50, 88]]
      return `<path d="${CAP}" fill="${c}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` +
        bumps.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="${c}" stroke="${LINE}" stroke-width="3"/>`).join('')
    } },
    { id: 'coleta', name: 'Coleta', svg: () => `
      <path d="${CAP}" fill="#8a4b2f" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M148 62 Q178 72 172 106 Q168 130 152 136 Q162 104 144 82 Z" fill="#8a4b2f" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
    { id: 'morado', name: 'Melena morada', svg: () => `
      <path d="${CAP}" fill="#9d5bd2" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M46 78 Q38 150 56 152 Q64 112 58 82 Z" fill="#9d5bd2" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M154 78 Q162 150 144 152 Q136 112 142 82 Z" fill="#9d5bd2" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
  ],
  eyes: [
    { id: 'normal', name: 'Normales', svg: () => `
      <ellipse cx="78" cy="90" rx="10" ry="11" fill="#fff" stroke="${LINE}" stroke-width="2.5"/>
      <ellipse cx="122" cy="90" rx="10" ry="11" fill="#fff" stroke="${LINE}" stroke-width="2.5"/>
      <circle cx="78" cy="91" r="5.2" fill="${DARK}"/><circle cx="122" cy="91" r="5.2" fill="${DARK}"/>
      <circle cx="80" cy="89" r="1.8" fill="#fff"/><circle cx="124" cy="89" r="1.8" fill="#fff"/>` },
    { id: 'feliz', name: 'Felices', svg: () => `
      <path d="M68 92 Q78 80 88 92" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>
      <path d="M112 92 Q122 80 132 92" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>` },
    { id: 'guiño', name: 'Guiño', svg: () => `
      <ellipse cx="78" cy="90" rx="10" ry="11" fill="#fff" stroke="${LINE}" stroke-width="2.5"/>
      <circle cx="78" cy="91" r="5.2" fill="${DARK}"/>
      <path d="M112 92 Q122 80 132 92" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>` },
    { id: 'estrella', name: 'Estrella', svg: () => `
      <polygon points="${star(78, 90, 12)}" fill="#ffd45e" stroke="${LINE}" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="${star(122, 90, 12)}" fill="#ffd45e" stroke="${LINE}" stroke-width="2.5" stroke-linejoin="round"/>` },
    { id: 'sueño', name: 'Con sueño', svg: () => `
      <path d="M68 88 Q78 96 88 88" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>
      <path d="M112 88 Q122 96 132 88" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>` },
  ],
  mouth: [
    { id: 'sonrisa', name: 'Sonrisa', svg: () => `<path d="M80 116 Q100 134 120 116" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>` },
    { id: 'abierto', name: 'Abierta', svg: () => `<path d="M86 114 Q100 112 114 114 Q110 132 100 132 Q90 132 86 114 Z" fill="${DARK}" stroke="${LINE}" stroke-width="2.5"/><path d="M92 124 Q100 120 108 124 Q104 130 100 130 Q96 130 92 124 Z" fill="#ff8fa3"/>` },
    { id: 'boca', name: 'Oh', svg: () => `<ellipse cx="100" cy="122" rx="9" ry="12" fill="${DARK}" stroke="${LINE}" stroke-width="2.5"/>` },
    { id: 'lengua', name: 'Lengüeta', svg: () => `<path d="M82 114 Q100 128 118 114" fill="none" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/><path d="M92 118 Q100 118 108 118 L106 134 Q100 138 94 134 Z" fill="#ff8fa3" stroke="${LINE}" stroke-width="2.5"/>` },
    { id: 'dientes', name: 'Dientes', svg: () => `<path d="M82 116 Q100 132 118 116 Q100 124 82 116 Z" fill="#fff" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
  ],
  clothes: [
    { id: 'camiseta', name: 'Camiseta', svg: () => `<path d="${BODY}" fill="#f4f5f8" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/>` },
    { id: 'sudadera', name: 'Sudadera', svg: () => `<path d="${BODY}" fill="#b18cff" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/><path d="M62 158 Q100 182 138 158 Q140 142 120 148 Q100 154 80 148 Q60 142 62 158 Z" fill="#8f6ce0" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
    { id: 'vestido', name: 'Vestido', svg: () => `<path d="M24 200 Q26 166 60 158 Q80 170 100 170 Q120 170 140 158 Q174 166 176 200 Z" fill="#ff9ec4" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/>` },
    { id: 'uniforme', name: 'Uniforme', svg: () => `<path d="${BODY}" fill="#3f6fd8" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/><path d="M88 156 L100 176 L112 156 Q100 148 88 156 Z" fill="#fff" stroke="${LINE}" stroke-width="2.5"/>` },
    { id: 'chaqueta', name: 'Chaqueta', svg: () => `<path d="${BODY}" fill="#4c4a6b" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/><line x1="100" y1="158" x2="100" y2="200" stroke="${LINE}" stroke-width="3"/>` },
    { id: 'rojo', name: 'Camiseta roja', svg: () => `<path d="${BODY}" fill="#ff6b6b" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="100" cy="184" r="10" fill="#fff" opacity="0.85"/><path d="M95 184 l3 4 6-8" fill="none" stroke="#34c77b" stroke-width="3" stroke-linecap="round"/>` },
  ],
  accessory: [
    { id: 'ninguno', name: 'Ninguno', svg: () => '' },
    { id: 'gafas', name: 'Gafas', svg: () => `<g fill="none" stroke="${LINE}" stroke-width="3.5"><circle cx="78" cy="90" r="14" fill="#9fc7f0" opacity="0.25"/><circle cx="122" cy="90" r="14" fill="#9fc7f0" opacity="0.25"/><line x1="92" y1="90" x2="108" y2="90"/><line x1="64" y1="88" x2="52" y2="86"/><line x1="136" y1="88" x2="148" y2="86"/></g>` },
    { id: 'lazo', name: 'Lazo', svg: () => `<path d="M100 40 L80 26 Q70 40 80 54 Z" fill="#ff8fb1" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/><path d="M100 40 L120 26 Q130 40 120 54 Z" fill="#ff8fb1" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="40" r="6" fill="#ff6b8a" stroke="${LINE}" stroke-width="2.5"/>` },
    { id: 'corona', name: 'Corona', svg: () => `<path d="M60 60 L60 30 L82 48 L100 24 L118 48 L140 30 L140 60 Z" fill="#ffd45e" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="52" r="4" fill="#ff6b8a"/>` },
    { id: 'diadema', name: 'Visera', svg: () => `<path d="M45 70 Q100 20 155 70 Q100 44 45 70 Z" fill="#6bdcff" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>` },
    { id: 'pecas', name: 'Pecas', svg: () => `<g fill="#a05a2c" opacity="0.55"><circle cx="66" cy="104" r="2.2"/><circle cx="74" cy="110" r="2.2"/><circle cx="82" cy="103" r="2.2"/><circle cx="118" cy="103" r="2.2"/><circle cx="126" cy="110" r="2.2"/><circle cx="134" cy="104" r="2.2"/></g>` },
  ],
  bg: [
    { id: 'lila', name: 'Lila', svg: () => `<rect width="200" height="200" fill="#efe6ff"/>` },
    { id: 'rosa', name: 'Rosa', svg: () => `<rect width="200" height="200" fill="#ffd9ea"/>` },
    { id: 'menta', name: 'Menta', svg: () => `<rect width="200" height="200" fill="#d6f5e3"/>` },
    { id: 'cielo', name: 'Cielo', svg: () => `<rect width="200" height="200" fill="#cfeaff"/><circle cx="40" cy="40" r="16" fill="#fff" opacity="0.8"/><circle cx="60" cy="46" r="12" fill="#fff" opacity="0.8"/>` },
    { id: 'noche', name: 'Noche', svg: () => `<rect width="200" height="200" fill="#33315e"/><circle cx="150" cy="45" r="18" fill="#f4f0c0"/><circle cx="60" cy="60" r="2" fill="#fff"/><circle cx="110" cy="40" r="1.6" fill="#fff"/><circle cx="40" cy="120" r="1.8" fill="#fff"/>` },
  ],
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

const ORDER: CategoryId[] = ['bg', 'clothes', 'skin', 'mouth', 'eyes', 'hair', 'accessory']

let seq = 0
export function newUid(): string {
  seq += 1
  return `av${seq}`
}

export function getPiece(cat: CategoryId, id: string | undefined): Piece {
  const list = PIECES[cat]
  return list.find((p) => p.id === id) ?? list[0]
}

// Interior del avatar (bust) listo para meter dentro de un <svg> o <g>.
// Con includeBg=false se omite el fondo (para incrustar el busto en escenas).
export function avatarInner(parts: Record<string, string>, uid: string, includeBg = true): string {
  const skin = getPiece('skin', parts.skin)
  return ORDER.filter((cat) => includeBg || cat !== 'bg').map((cat) => {
    if (cat === 'skin') return skinLayer(skin.color ?? '#ffd9b3')
    const p = getPiece(cat, parts[cat])
    return p.svg ? p.svg(uid) : ''
  }).join('')
}

// SVG completo (para tarjetas). viewBox 0..200.
export function avatarSVG(parts: Record<string, string>, label = 'Avatar'): string {
  const uid = newUid()
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="avatar-svg" role="img" aria-label="${label}">${avatarInner(parts, uid)}</svg>`
}
