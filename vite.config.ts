import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    root: 'src',
    publicDir: "src",
    build: {
      lib: {
        entry: 'index.html',
        name: 'Index',
        fileName: 'index',
        formats: ['iife'],
      },
      target: 'esnext',
      sourcemap: true,
      emptyOutDir: false,
      cssCodeSplit: false,
      rollupOptions: {
        external: ['@fontsource/fira-sans/400.css', '@fontsource/fira-sans/400-italic.css'],
        output: {
          entryFileNames: () => {
            return `[name].js`;
          },
        },
      },
      outDir: '../build',
    },
  };
});
