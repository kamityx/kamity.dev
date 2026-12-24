import { makeProject } from '@revideo/core';
import scene from '../scenes/tile-palette-antes-depois?scene';

export default makeProject({
  name: 'tile-palette-antes-depois',
  scenes: [scene],
  settings: {
    shared: {
      size: { x: 1280, y: 720 },
    },
    rendering: {
      fps: 30,
      exporter: {
        name: '@revideo/core/ffmpeg',
        options: {
          format: 'mp4',
        },
      },
    },
  },
});
