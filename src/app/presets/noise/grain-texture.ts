import { BgPreset } from '../../models/preset.model';

export const grainTexture: BgPreset = {
  id: 'grain-texture',
  name: 'Grain Texture',
  category: 'noise',
  tags: ['grain', 'texture', 'film', 'noise', 'analog'],
  description: 'Film grain effect using SVG feTurbulence filter overlay',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: {{bg}};\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='{{frequency}}' numOctaves='{{octaves}}' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='{{opacity}}'/%3E%3C/svg%3E");\n  background-size: 256px 256px;\n  image-rendering: pixelated;\n  animation: grain-shift {{speed}}s steps(6) infinite;\n}\n@keyframes grain-shift {\n  0% { transform: translate(0, 0); }\n  20% { transform: translate(-5px, 5px); }\n  40% { transform: translate(5px, -5px); }\n  60% { transform: translate(-3px, -3px); }\n  80% { transform: translate(3px, 3px); }\n  100% { transform: translate(0, 0); }\n}`,
  controls: [
    { type: 'color', key: 'bg', label: 'Background' },
    { type: 'range', key: 'frequency', label: 'Grain Size', min: 0.5, max: 3, step: 0.1 },
    { type: 'range', key: 'octaves', label: 'Detail', min: 2, max: 6, step: 1 },
    { type: 'range', key: 'opacity', label: 'Grain Opacity', min: 0.02, max: 0.3, step: 0.02 },
    { type: 'range', key: 'speed', label: 'Animation Speed', min: 3, max: 15, step: 1 },
  ],
  defaults: { bg: '#1a1a1a', frequency: 1.5, octaves: 3, opacity: 0.08, speed: 6 },
};
