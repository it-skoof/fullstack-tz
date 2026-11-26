import { defineConfig, loadEnv } from 'vite';
import path from 'node:path';
import react from '@vitejs/plugin-react';




export default defineConfig(({mode}) => {


  const env = loadEnv(mode, './');
  return {
    root: '.',
    plugins: [react()],
    resolve: { 
      alias: { 
        '@': path.resolve(__dirname, './src') 
      } 
    },
    build: {
      emptyOutDir: true,
      outDir: 'dist'
    },
    preview: {
      host: '0.0.0.0',
    },
    server: {
      host: '0.0.0.0',
      proxy: {
        '/proxy': {
          target: env.VITE_API_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/\/proxy/, '')
        },
      },
    },
  }
});
