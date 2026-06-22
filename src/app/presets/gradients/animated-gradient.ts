import { BgPreset } from '../../models/preset.model';

export const animatedGradient: BgPreset = {
  id: 'animated-gradient',
  name: 'Flowing Gradient',
  category: 'gradients',
  tags: ['flow', 'smooth', 'linear', 'modern'],
  description: 'Smoothly flowing linear gradient',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(\n    {{angle}}deg,\n    {{primary}},\n    {{secondary}},\n    {{accent}},\n    {{primary}}\n  );\n  background-size: 400% 400%;\n  animation: flow-gradient {{speed}}s ease infinite;\n}\n@keyframes flow-gradient {\n  0% { background-position: 0% 50%; }\n  50% { background-position: 100% 50%; }\n  100% { background-position: 0% 50%; }\n}`,
  controls: [
    { type: 'color', key: 'primary', label: 'Color 1' },
    { type: 'color', key: 'secondary', label: 'Color 2' },
    { type: 'color', key: 'accent', label: 'Color 3' },
    { type: 'range', key: 'angle', label: 'Angle', min: 0, max: 360, step: 15 },
    { type: 'range', key: 'speed', label: 'Speed', min: 2, max: 30, step: 1 },
  ],
  defaults: {
    primary: '#ff6b6b',
    secondary: '#feca57',
    accent: '#48dbfb',
    angle: 135,
    speed: 8,
  },
};
