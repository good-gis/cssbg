import { BgPreset } from '../../models/preset.model';

export const rotatingSquares: BgPreset = {
  id: 'rotating-squares',
  name: 'Rotating Squares',
  category: 'geometry',
  tags: ['squares', 'rotating', 'geometric', 'animated', 'modern'],
  description: 'Multiple squares rotating at different speeds',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: {{bg}};\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  width: {{size1}}px;\n  height: {{size1}}px;\n  border: {{borderWidth}}px solid {{primary}};\n  top: 20%;\n  left: 20%;\n  animation: rot-sq-1 {{speed1}}s linear infinite;\n  border-radius: {{radius}}px;\n  opacity: {{opacity}};\n}\n.bg-layer::after {\n  content: '';\n  position: absolute;\n  width: {{size2}}px;\n  height: {{size2}}px;\n  border: {{borderWidth}}px solid {{secondary}};\n  top: 50%;\n  right: 25%;\n  animation: rot-sq-2 {{speed2}}s linear infinite reverse;\n  border-radius: {{radius}}px;\n  opacity: {{opacity}};\n}\n@keyframes rot-sq-1 {\n  0% { transform: translate(-50%, -50%) rotate(0deg); }\n  100% { transform: translate(-50%, -50%) rotate(360deg); }\n}\n@keyframes rot-sq-2 {\n  0% { transform: translate(50%, -50%) rotate(0deg); }\n  100% { transform: translate(50%, -50%) rotate(360deg); }\n}`,
  controls: [
    { type: 'color', key: 'primary', label: 'Square 1' },
    { type: 'color', key: 'secondary', label: 'Square 2' },
    { type: 'color', key: 'bg', label: 'Background' },
    { type: 'range', key: 'size1', label: 'Size 1', min: 40, max: 300, step: 10 },
    { type: 'range', key: 'size2', label: 'Size 2', min: 40, max: 300, step: 10 },
    { type: 'range', key: 'borderWidth', label: 'Border Width', min: 1, max: 10, step: 1 },
    { type: 'range', key: 'radius', label: 'Border Radius', min: 0, max: 50, step: 2 },
    { type: 'range', key: 'speed1', label: 'Speed 1', min: 2, max: 30, step: 1 },
    { type: 'range', key: 'speed2', label: 'Speed 2', min: 2, max: 30, step: 1 },
    { type: 'range', key: 'opacity', label: 'Opacity', min: 0.1, max: 1, step: 0.05 },
  ],
  defaults: { primary: '#fd79a8', secondary: '#00cec9', bg: '#0d0d0d', size1: 120, size2: 80, borderWidth: 3, radius: 8, speed1: 12, speed2: 8, opacity: 0.7 },
};
