import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

// masuda-mtg.com/initiative で公開するための設定。
// Gemini API は使っていないので、AI Studio が入れた GEMINI_API_KEY の埋め込みは削除した。
export default defineConfig(() => {
  return {
    base: '/initiative/',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      // wrangler.toml の [assets] directory ("./dist") 直下に、
      // masuda-mtg.com/initiative/ と同じ階層でビルド成果物を置く。
      outDir: 'dist/initiative',
      emptyOutDir: true,
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
