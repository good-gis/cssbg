import { BgPreset } from '../../models/preset.model';

export const rainbowFlow: BgPreset = {
  id: 'rainbow-flow',
  name: 'Rainbow Flow',
  category: 'gradients',
  tags: ['rainbow', 'colorful', 'vibrant', 'animated'],
  description: 'Full spectrum rainbow that slowly shifts',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(\n    {{angle}}deg,\n    #ff0000, #ff8800, #ffff00, #00ff00, #0088ff, #4400ff, #ff00ff\n  );\n  background-size: 400% 400%;\n  animation: rainbow {{speed}}s linear infinite;\n  filter: saturate({{saturation}}%) brightness({{brightness}}%);\n}\n@keyframes rainbow {\n  0% { background-position: 0% 50%; }\n  100% { background-position: 100% 50%; }\n}`,
  controls: [
    { type: 'range', key: 'angle', label: 'Angle', min: 0, max: 360, step: 15 },
    { type: 'range', key: 'speed', label: 'Speed', min: 2, max: 30, step: 1 },
    { type: 'range', key: 'saturation', label: 'Saturation', min: 50, max: 300, step: 10 },
    { type: 'range', key: 'brightness', label: 'Brightness', min: 30, max: 150, step: 5 },
  ],
  defaults: {
    angle: 90,
    speed: 10,
    saturation: 100,
    brightness: 60,
  },
};
