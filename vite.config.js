import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';
import { fileURLToPath, URL } from 'node:url';

// Assets are built to public/build with a manifest.json. On Laravel 5.4 there is
// no @vite Blade directive, so views resolve hashed files through the vite_asset()
// helper (app/helpers.php), which reads public/build/manifest.json.
export default defineConfig({
    base: '/build/',
    // Output lives under public/build; Vite must not treat public/ as its own
    // static dir (that would copy the whole public tree into the build folder).
    publicDir: false,
    plugins: [vue()],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./resources/assets/js', import.meta.url)),
        },
    },
    css: {
        preprocessorOptions: {
            scss: {
                loadPaths: ['node_modules'],
                quietDeps: true,
                silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'slash-div', 'legacy-js-api'],
            },
        },
    },
    build: {
        manifest: 'manifest.json',
        outDir: 'public/build',
        emptyOutDir: true,
        commonjsOptions: {
            include: [/sweetalert\.min\.js$/, /node_modules/],
            transformMixedEsModules: true,
        },
        rollupOptions: {
            input: {
                'frontend-css': 'resources/assets/sass/frontend/app.scss',
                'backend-css': 'resources/assets/sass/backend/app.scss',
                'frontend': 'resources/assets/js/frontend/app.js',
                'backend': 'resources/assets/js/backend/app.js',
            },
        },
    },
});
