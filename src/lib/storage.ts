// Guardado del progreso en localStorage (la "base de datos" local del juego).
// Clave SIN dos puntos a propósito: un patrón "clave:valor" puede ser
// confundido por filtros de secretos y corromper el texto del archivo.
// OJO: la clave se queda 'mimiword-save-v3' aunque el juego ahora se escriba
// 'Mimi World'. Cambiar la clave dejaria a todo el mundo sin partida guardada.

const KEY = 'mimiword-save-v3'

export interface Avatar {
  id: string
  name: string
  parts: Record<string, string>
  createdAt: number
}

// Colocación dentro de una escena: id + posición (si se arrastró)
export interface Placement {
  id: string
  x?: number
  y?: number
  d?: number // dirección: 1 mira a la derecha, -1 a la izquierda
  f?: number // planta (3D)
}

export interface Needs {
  hunger: number
  energy: number
  happy: number
  ts: number
}

export interface DecorPlaced {
  uid: string
  item: string // id del catalogo DECOR_ITEMS
  x: number
  z: number
}

export interface GameState {
  version: 3
  avatars: Avatar[]
  hearts: number
  placements: Record<string, Placement[]>
  decor: Record<string, DecorPlaced[]>
  visited: string[]
  interactions: number
  photos: number
  claimed: string[]
  needs: Record<string, Needs>
  music?: boolean
  record?: number
  decor2d?: Record<string, Array<{ uid: string; item: string; x: number; y: number }>>
}

function starterAvatar(): Avatar {
  return {
    id: 'mimi',
    name: 'Mimi',
    parts: {
      skin: 'claro',
      hair: 'morado',
      eyes: 'normal',
      mouth: 'sonrisa',
      clothes: 'sudadera',
      accessory: 'lazo',
      bg: 'lila',
    },
    createdAt: Date.now(),
  }
}

function defaultState(): GameState {
  return {
    version: 3,
    avatars: [starterAvatar()],
    hearts: 0,
    placements: {},
    decor: {},
    visited: [],
    interactions: 0,
    photos: 0,
    claimed: [],
    needs: {},
    music: true,
    decor2d: {},
  }
}

// Necesidades de un avatar con DECAIMIENTO por tiempo real transcurrido.
// Bajan despacio (≈1 punto cada 2 min) y nunca pasan de 0-100.
export function getNeeds(s: GameState, id: string): Needs {
  const now = Date.now()
  const prev = s.needs[id]
  if (!prev) {
    const fresh: Needs = { hunger: 70, energy: 80, happy: 75, ts: now }
    s.needs[id] = fresh
    return fresh
  }
  const mins = (now - prev.ts) / 60000
  const drop = Math.min(30, mins * 0.5) // hasta 30 de castigo por ausencia
  const n: Needs = {
    hunger: clamp(prev.hunger - drop * 1.0),
    energy: clamp(prev.energy - drop * 0.7),
    happy: clamp(prev.happy - drop * 0.9),
    ts: now,
  }
  s.needs[id] = n
  return n
}

export function clamp(v: number): number {
  return Math.max(4, Math.min(100, Math.round(v)))
}

export function loadState(): GameState {
  const base = defaultState()
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) {
      saveState(base)
      return base
    }
    const s = JSON.parse(raw) as Partial<GameState>
    const out = { ...base, ...s, version: 3 as const }
    if (!Array.isArray(out.avatars) || out.avatars.length === 0) out.avatars = base.avatars
    if (!out.placements || typeof out.placements !== 'object') out.placements = {}
    // migración v2 -> v3: colocaciones eran lista de ids
    for (const k of Object.keys(out.placements)) {
      const arr = out.placements[k] as unknown as Array<string | Placement>
      out.placements[k] = (arr ?? []).map((p) =>
        typeof p === 'string' ? { id: p } : { id: p.id, x: p.x, y: p.y },
      )
    }
    if (!Array.isArray(out.visited)) out.visited = []
    if (!Array.isArray(out.claimed)) out.claimed = []
    if (!out.needs || typeof out.needs !== 'object') out.needs = {}
    if (!out.decor || typeof out.decor !== 'object') out.decor = {}
    if (!out.decor2d || typeof out.decor2d !== 'object') out.decor2d = {}
    if (typeof out.interactions !== 'number') out.interactions = 0
    if (typeof out.photos !== 'number') out.photos = 0
    if (typeof out.hearts !== 'number' || !Number.isFinite(out.hearts)) out.hearts = 0
    return out
  } catch {
    return base
  }
}

export function saveState(s: GameState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    /* navegador sin espacio: el juego sigue, solo no persiste */
  }
}

// Actualiza los contadores de corazones visibles
export function refreshHearts(hearts: number): void {
  document
    .querySelectorAll<HTMLElement>('[data-hearts]')
    .forEach((el) => {
      el.textContent = String(hearts)
    })
}
