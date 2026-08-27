// @ts-check
import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sanity from '@sanity/astro';
import vercel from '@astrojs/vercel';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

// Load environment variables from .env.local (only in development)
if (!process.env.VERCEL) {
  dotenv.config({ path: '.env.local' });
}

// Check if we're building for production (Vercel)
const isProduction = process.env.NODE_ENV === 'production' || process.env.VERCEL;

// Check if we're building for mobile (Capacitor)
const isMobile = process.env.BUILD_TARGET === 'mobile';

// Enable Sanity Studio only when explicitly requested
const enableStudio = process.env.ENABLE_SANITY_STUDIO === 'true';
console.log('Studio enabled:', enableStudio);
console.log('Build target:', isMobile ? 'mobile (static)' : 'web (server)');

// https://astro.build/config
export default defineConfig({
  output: isMobile ? 'static' : 'server',
  // Legacy single-exam URLs, from before routes were exam-scoped. Kept so shared
  // links and the installed PWA keep working. Must match DEFAULT_EXAM_ID in
  // src/lib/exams/index.ts.
  redirects: {
    '/quiz': '/ad0-e128/quiz',
    '/catalog': '/ad0-e128/catalog',
    '/final-exam': '/ad0-e128/final-exam',
    '/submit': '/ad0-e128/submit',
  },
  // For mobile: output quiz.html (not quiz/index.html) so Capacitor WebView resolves correctly
  ...(isMobile ? { build: { format: 'file' }, trailingSlash: 'never' } : {}),
  // Only use adapter for production web builds
  adapter: (!isMobile && isProduction) ? vercel({
    // functionPerRoute was removed in @astrojs/vercel v8 — it was silently
    // ignored at runtime and is the repo's only tsc error.
    maxDuration: 60,
    webAnalytics: {
      enabled: true
    }
  }) : undefined,
  vite: {
    ssr: {},
    resolve: {
      dedupe: ['react', 'react-dom', 'vue'],
      alias: {
        // Avoid resolving native optional dep
        fsevents: fileURLToPath(new URL('./stubs/empty.js', import.meta.url))
      }
    },
    optimizeDeps: {
      include: [
        'react', 
        'react-dom', 
        'vue',
        '@vue/compiler-core',
        '@vue/compiler-dom',
        '@vue/compiler-sfc',
        '@vue/compiler-ssr',
        '@vue/reactivity',
        '@vue/runtime-core',
        '@vue/runtime-dom',
        '@vue/server-renderer',
        '@vue/shared',
        '@astrojs/vue'
      ],
      exclude: ['fsevents', 'chokidar']
    },
    build: {
      rollupOptions: {
        external: ['fsevents']
      }
    }
  },
  integrations: [
    vue(),
    react(),
    tailwind(),
    // Conditionally include Sanity Studio integration
    ...(enableStudio ? [
      sanity({
        projectId: 'z5tty2va',
        dataset: 'production',
        useCdn: true,
        studioBasePath: '/admin',
      })
    ] : [])
  ]
});