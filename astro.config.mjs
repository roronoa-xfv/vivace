// @ts-check
import { defineConfig } from 'astro/config';

import preact from '@astrojs/preact';

import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';

// https://astro.build/config
export default defineConfig({
  integrations: [
    // Todo el código propio de UI (el selector, el formulario) es Preact.
    // El patrón se limita a .tsx/.jsx: si abarcara los .astro, el plugin de JSX
    // intentaría procesar sus estilos y rompería el build.
    preact({ include: ['src/components/**/*.{tsx,jsx}'] }),
    // React solo para la interfaz de Keystatic (fase 3); nunca para componentes propios.
    react({ exclude: ['src/components/**/*.{tsx,jsx}'] }),
    markdoc(),
  ],
});
