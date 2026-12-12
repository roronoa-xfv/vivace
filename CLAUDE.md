# Ensamble Vivace

Web para contratar el ensamble. Migración del sitio HTML original.

## Stack

- Astro 7 (7.4.14 instalado; el diagnóstico menciona Astro 6, pero se usa 7) + Content Collections (fuente única de datos del repertorio)
- Keystatic para editar contenido
- Preact para el selector de canciones
- Astro Actions + D1 o Supabase para registrar consultas (fase posterior)
- Gestor de paquetes: pnpm

## Contexto

Leé docs/diagnostico-ensamble-vivace.md antes de cambiar algo: ahí están
los bugs, las atribuciones corregidas y el plan por fases.

## Reglas

- Respondé en español argentino.
- Repertorio vigente: la unión de brochure y catálogo (fase 0 cerrada el
  2026-12-09). Sin duplicados y con las atribuciones corregidas. Cada canción
  lleva el campo `activa` para que el ensamble pueda dar de baja lo que ya no toca.
- Componentes de UI propios en `src/components/` y siempre en Preact
  (`preact/hooks`, no `react`). React queda solo para Keystatic.

## Pendientes

- Configurar `site` en astro.config.mjs y el sitemap al definir el despliegue
  (sin dominio por ahora).
