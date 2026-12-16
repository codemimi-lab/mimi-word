# Mimi World 🌍

Un juego de **vida y roles** para la web, inspirado en Avatar World pero con
dos diferencias de principio:

1. **Gratis de verdad**: sin compras, sin suscripciones, sin anuncios.
   *Todas* las piezas están disponibles desde el primer minuto.
2. **Avatares ilimitados**: crea y guarda todos los avatares que quieras.

## Cómo se juega

1. **Crea avatares** en el estudio: piel, pelo, ojos, boca, ropa, extras y fondo.
   Guárdalos con nombre (sin límite) y usa "Sorpréndeme 🎲" para looks locos.
2. **Explora el mundo**: casa, parque, playa, colegio y el estudio de estilos.
3. **Juega las escenas**: coloca avatares en cada lugar, toca los objetos
   (puntos morados) para ver reacciones y gana corazones 💗 (decorativos:
   no hay nada que comprar).
4. **Exporta/importa tu galería** en un archivo JSON para no perder nunca tus
   personajes (por ejemplo al cambiar de dispositivo).

## Cómo funciona (capas de aprendizaje)

- **Astro** genera un sitio **estático**: páginas HTML rápidas que cualquier
  navegador puede ejecutar. Las páginas interactivas usan *islands*
  (`<script>` de la página) en TypeScript vanilla.
- **`localStorage`** es la base de datos local del navegador: avatares,
  corazones y colocaciones por lugar. Sin servidores ni cuentas.
  - La clave se llama `mimiword-save-v2`, **sin dos puntos**: un patrón
    tipo `clave:valor` puede disparar filtros de secretos de herramientas
    y corromper el texto al guardarse.
- Los avatares y las escenas se dibujan en **SVG** (vector = ligero y nítido).
  El avatar es una pila de capas: fondo → ropa → piel → boca → ojos → pelo →
  extras. Dentro de una escena se omite su capa de fondo.

## Desarrollo

```sh
# fnm primero (entornos no interactivos)
export PATH="$HOME/.local/share/fnm:$PATH" && eval "$(fnm env --shell bash)"

npm run dev              # o: npx astro dev --background
npm run build && npm run preview
```

> ⚠️ Hardware: este repo fija `@astrojs/compiler-rs` a `0.5.2` con
> `overrides` en `package.json` (el Mac Pro 2013 no tiene AVX2 y el
> compilador nativo de Astro 7 peta sin ese fix). No quitar sin verificar
> `npm run build`.

## Estructura

```
src/
  layouts/Layout.astro        cabecera, navegación, contador de corazones
  pages/
    index.astro               mapa del mundo + tu familia de avatares
    estudio.astro             creador de avatares (ilimitados)
    mundo/[lugar].astro       escenas interactivas (una por lugar)
    como-jugar.astro          instrucciones
  lib/
    avatar.ts                 motor SVG de avatares (piezas y capas)
    world.ts                  lugares: arte SVG, hotspots, huecos
    storage.ts                guardado en localStorage (clave sin ":")
  styles/global.css           estética pastel del juego
```
