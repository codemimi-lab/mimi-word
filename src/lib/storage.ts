// Guardado del progreso en localStorage (la "base de datos" local del juego).
// Clave SIN dos puntos a propósito: un patrón "clave:valor" puede ser
// confundido por filtros de secretos y corromper el texto del archivo.

const KEY = 'mimiword-save-v2'

export interface Avatar {
  id: string
  name: string
  parts: Record<string, string>
  createdAt: number
}

export interface GameState {
  version: 2
  avatars: Avatar[]
  hearts: number
  placements: Record<string, string[]>
  seenIntro: boolean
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
    version: 2,
    avatars: [starterAvatar()],
    hearts: 0,
    placements: {},
    seenIntro: false,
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
    if (s.version !== 2 || !Array.isArray(s.avatars)) {
      // versión antigua o dato corrupto: empezamos limpio de la nueva vida
      saveState(base)
      return base
    }
    return {
      version: 2,
      avatars: s.avatars.length ? s.avatars : base.avatars,
      hearts: typeof s.hearts === 'number' ? s.hearts : 0,
      placements: s.placements && typeof s.placements === 'object' ? s.placements : {},
      seenIntro: !!s.seenIntro,
    }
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
  document.querySelectorAll<HTMLElement>('[data-hearts]')
    .forEach((el) => { el.textContent = String(hearts) })
}
