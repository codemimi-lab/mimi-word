// Catalogo de muebles decorables (estilo salas de ZEPETO).
// Cada articulo es una lista de props relativas al punto de colocacion (x, z).

import type { Prop } from './game3d';

export interface DecorItem {
  id: string
  name: string
  emoji: string
  props: Prop[]
}

export const DECOR_ITEMS: DecorItem[] = [
  {
    id: 'alfombra', name: 'Alfombra', emoji: '🟪',
    props: [
      { kind: 'cyl', args: [2.1, 2.2, 0.05], color: '#c98fd0', pos: [0, 0.045, 0] },
      { kind: 'cyl', args: [1.5, 1.6, 0.06], color: '#b06ab0', pos: [0, 0.06, 0] },
    ],
  },
  {
    id: 'puf', name: 'Puff', emoji: '🍑',
    props: [
      { kind: 'cyl', args: [0.75, 0.9, 0.7], color: '#ff8fb1', pos: [0, 0.35, 0] },
      { kind: 'cyl', args: [0.6, 0.6, 0.08], color: '#ffc9de', pos: [0, 0.72, 0] },
    ],
  },
  {
    id: 'lampara', name: 'Lámpara', emoji: '💡',
    props: [
      { kind: 'cyl', args: [0.4, 0.5, 0.12], color: '#3a2f4a', pos: [0, 0.06, 0] },
      { kind: 'cyl', args: [0.08, 0.08, 2.2], color: '#5a5a72', pos: [0, 1.2, 0] },
      { kind: 'cone', args: [0.7, 0.9], color: '#ffd45e', pos: [0, 2.6, 0] },
    ],
  },
  {
    id: 'planta', name: 'Planta', emoji: '🪴',
    props: [
      { kind: 'cyl', args: [0.42, 0.36, 0.7], color: '#c96a3b', pos: [0, 0.35, 0] },
      { kind: 'cone', args: [0.75, 1.6], color: '#4d9e5f', pos: [0, 1.4, 0] },
      { kind: 'sphere', args: [0.4], color: '#57a860', pos: [0.3, 1.1, 0.2] },
    ],
  },
  {
    id: 'osito', name: 'Osito gigante', emoji: '🧸',
    props: [
      { kind: 'sphere', args: [0.75], color: '#c9915a', pos: [0, 0.7, 0] },
      { kind: 'sphere', args: [0.55], color: '#c9915a', pos: [0, 1.6, 0.15] },
      { kind: 'sphere', args: [0.2], color: '#a8794f', pos: [-0.42, 2.02, 0.1] },
      { kind: 'sphere', args: [0.2], color: '#a8794f', pos: [0.42, 2.02, 0.1] },
      { kind: 'sphere', args: [0.12], color: '#3a2f4a', pos: [0, 1.62, 0.62] },
    ],
  },
  {
    id: 'camita', name: 'Camita de mascotas', emoji: '🛏️',
    props: [
      { kind: 'box', args: [2.4, 0.4, 1.7], color: '#b5793f', pos: [0, 0.2, 0] },
      { kind: 'box', args: [2.3, 0.25, 1.6], color: '#ffe9c4', pos: [0, 0.5, 0] },
      { kind: 'box', args: [0.9, 0.2, 0.7], color: '#ff8fb1', pos: [-0.6, 0.68, 0] },
    ],
  },
  {
    id: 'estanteria', name: 'Estantería', emoji: '📚',
    props: [
      { kind: 'box', args: [1.8, 2.4, 0.6], color: '#a8794f', pos: [0, 1.2, 0] },
      { kind: 'box', args: [1.5, 0.5, 0.4], color: '#5a8bd8', pos: [0, 1.85, 0.12] },
      { kind: 'box', args: [1.5, 0.5, 0.4], color: '#f5b942', pos: [0, 1.15, 0.12] },
      { kind: 'box', args: [1.5, 0.5, 0.4], color: '#8ae08a', pos: [0, 0.45, 0.12] },
    ],
  },
  {
    id: 'mesita', name: 'Mesa dulce', emoji: '🍩',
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
    id: 'disco', name: 'Bola de disco', emoji: '🪩',
    props: [
      { kind: 'cyl', args: [0.14, 0.2, 1.4], color: '#5a5a72', pos: [0, 0.7, 0] },
      { kind: 'sphere', args: [0.55], color: '#cfeaff', pos: [0, 1.9, 0] },
    ],
  },
  {
    id: 'arcoiris', name: 'Escalera arcoíris', emoji: '🌈',
    props: [
      { kind: 'box', args: [1.4, 0.3, 0.5], color: '#ff5c5c', pos: [0, 0.15, 0.8] },
      { kind: 'box', args: [1.4, 0.3, 0.5], color: '#ff8a3c', pos: [0, 0.45, 0.4] },
      { kind: 'box', args: [1.4, 0.3, 0.5], color: '#ffd45e', pos: [0, 0.75, 0] },
      { kind: 'box', args: [1.4, 0.3, 0.5], color: '#8ae08a', pos: [0, 1.05, -0.4] },
      { kind: 'box', args: [1.4, 0.3, 0.5], color: '#6bdcff', pos: [0, 1.35, -0.8] },
    ],
  },
];

export function decorById(id: string): DecorItem | undefined {
  return DECOR_ITEMS.find((d) => d.id === id);
}
