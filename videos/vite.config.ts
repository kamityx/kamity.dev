import { defineConfig } from 'vite';
import motionCanvas from '@revideo/vite-plugin';

export default defineConfig({
  plugins: [
    motionCanvas({
      project: ['./src/projects/*.ts'],
      output: './out',
    }),
  ],
  server: {
    port: 9000,
  },
});
