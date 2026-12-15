// Guardado del progreso en localStorage (la "base de datos" local del juego).
// Clave SIN dos puntos a propósito: un patrón "clave:valor" puede ser
// confundido por filtros de secretos y corromper el texto del archivo.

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
}

export interface GameState {
  version: 3
  avatars: Avatar[]
  hearts: number
  placements: Record<string, Placement[]>
  visited: string[]
  interactions: number
  photos: number
  claimed: string[]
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
    visited: [],
    interactions: 0,
    photos: 0,
    claimed: [],
  }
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
    if (typeof out.interactions !== 'number') out.interactions = 0
    if (typeof out.photos !== 'number') out.photos = 0
    if (typeof out.hearts !== 'number') out.hearts = 0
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
