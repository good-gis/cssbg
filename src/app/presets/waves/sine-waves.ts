import { BgPreset } from '../../models/preset.model';

export const sineWaves: BgPreset = {
  id: 'sine-waves',
  name: 'Sine Waves',
  category: 'waves',
  tags: ['sine', 'waves', 'animated', 'smooth', 'flowing'],
  description: 'Multiple sine-wave layers moving at different speeds',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: {{bg}};\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  width: 200%;\n  height: {{height1}}px;\n  background: {{primary}};\n  top: 30%;\n  left: 0;\n  border-radius: 50%;\n  animation: sine-1 {{speed1}}s linear infinite;\n  opacity: {{opacity1}};\n}\n.bg-layer::after {\n  content: '';\n  position: absolute;\n  width: 200%;\n  height: {{height2}}px;\n  background: {{secondary}};\n  bottom: 25%;\n  left: -50%;\n  border-radius: 50%;\n  animation: sine-2 {{speed2}}s linear infinite reverse;\n  opacity: {{opacity2}};\n}\n@keyframes sine-1 {\n  0% { transform: translateX(0); }\n  100% { transform: translateX(-50%); }\n}\n@keyframes sine-2 {\n  0% { transform: translateX(0); }\n  100% { transform: translateX(50%); }\n}`,
  controls: [
    { type: 'color', key: 'primary', label: 'Wave 1' },
    { type: 'color', key: 'secondary', label: 'Wave 2' },
    { type: 'color', key: 'bg', label: 'Background' },
    { type: 'range', key: 'height1', label: 'Wave 1 Height', min: 40, max: 300, step: 10 },
    { type: 'range', key: 'height2', label: 'Wave 2 Height', min: 40, max: 300, step: 10 },
    { type: 'range', key: 'speed1', label: 'Speed 1', min: 3, max: 25, step: 1 },
    { type: 'range', key: 'speed2', label: 'Speed 2', min: 3, max: 25, step: 1 },
    { type: 'range', key: 'opacity1', label: 'Opacity 1', min: 0.1, max: 0.8, step: 0.05 },
    { type: 'range', key: 'opacity2', label: 'Opacity 2', min: 0.1, max: 0.8, step: 0.05 },
  ],
  defaults: { primary: '#6c5ce7', secondary: '#00cec9', bg: '#0d0d0d', height1: 140, height2: 100, speed1: 8, speed2: 12, opacity1: 0.4, opacity2: 0.3 },
};
