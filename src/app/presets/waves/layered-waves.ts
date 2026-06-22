import { BgPreset } from '../../models/preset.model';

export const layeredWaves: BgPreset = {
  id: 'layered-waves',
  name: 'Layered Waves',
  category: 'waves',
  tags: ['waves', 'layered', 'animated', 'ocean', 'flowing'],
  description: 'Three overlapping wave layers with parallax motion',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: {{bg}};\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  width: 200%;\n  height: {{height1}}px;\n  background: {{primary}};\n  bottom: 10%;\n  left: 0;\n  border-radius: 40%;\n  animation: wave-1 {{speed1}}s linear infinite;\n  opacity: {{opacity1}};\n}\n.bg-layer::after {\n  content: '';\n  position: absolute;\n  width: 200%;\n  height: {{height2}}px;\n  background: {{secondary}};\n  bottom: 5%;\n  left: -25%;\n  border-radius: 35%;\n  animation: wave-2 {{speed2}}s linear infinite;\n  opacity: {{opacity2}};\n}\n@keyframes wave-1 {\n  0% { transform: translateX(0); }\n  100% { transform: translateX(-50%); }\n}\n@keyframes wave-2 {\n  0% { transform: translateX(0); }\n  100% { transform: translateX(50%); }\n}`,
  controls: [
    { type: 'color', key: 'primary', label: 'Wave 1' },
    { type: 'color', key: 'secondary', label: 'Wave 2' },
    { type: 'color', key: 'bg', label: 'Background' },
    { type: 'range', key: 'height1', label: 'Wave 1 Height', min: 50, max: 300, step: 10 },
    { type: 'range', key: 'height2', label: 'Wave 2 Height', min: 50, max: 300, step: 10 },
    { type: 'range', key: 'speed1', label: 'Speed 1', min: 3, max: 25, step: 1 },
    { type: 'range', key: 'speed2', label: 'Speed 2', min: 3, max: 25, step: 1 },
    { type: 'range', key: 'opacity1', label: 'Opacity 1', min: 0.1, max: 0.8, step: 0.05 },
    { type: 'range', key: 'opacity2', label: 'Opacity 2', min: 0.1, max: 0.8, step: 0.05 },
  ],
  defaults: { primary: '#0984e3', secondary: '#6c5ce7', bg: '#0a0a1a', height1: 180, height2: 120, speed1: 10, speed2: 15, opacity1: 0.35, opacity2: 0.25 },
};
