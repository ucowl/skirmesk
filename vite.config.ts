import adapter from '@sveltejs/adapter-static';
import { minimal2023Preset } from '@vite-pwa/assets-generator/config';
import { withPwa } from '@vite-pwa/sveltekit';
import { defineConfig } from 'vite';

const background = '#1b1f24';
const iconBackground = { background };

export default defineConfig({
  plugins: [
    // Runs the sveltekit() plugin itself, so it must not be added separately.
    withPwa(
      {
        compilerOptions: {
          // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
          runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true),
        },
        adapter: adapter(),
        // The PWA plugin takes its base from here. Relative paths would make the manifest, icon links and service
        // worker registration resolve against nested pages (/a/b would register /a/sw.js).
        paths: { relative: false },
      },
      {
        registerType: 'autoUpdate',
        // Every page is prerendered and precached. Without this, any unknown URL would be answered with the home page.
        generateSW: { navigateFallback: null },
        pwaAssets: {
          image: 'static/favicon.svg',
          // The preset pads icons with white by default; the source is already a full square, so fill edge to edge.
          // Maskable keeps a little padding so the helm stays inside Android's circular safe zone.
          preset: {
            ...minimal2023Preset,
            transparent: { ...minimal2023Preset.transparent, padding: 0 },
            maskable: { ...minimal2023Preset.maskable, padding: 0.1, resizeOptions: iconBackground },
            apple: { ...minimal2023Preset.apple, padding: 0, resizeOptions: iconBackground },
          },
        },
        manifest: {
          name: 'Great Helm sci-fi',
          short_name: 'Great Helm',
          description: 'Rules, cheatsheets and roster manager',
          theme_color: background,
          background_color: background,
          display: 'standalone',
          start_url: '/',
          scope: '/',
        },
      },
    ),
  ],
});
