import { BgPreset } from '../../models/preset.model';

export const fogMist: BgPreset = {
  id: 'fog-mist',
  name: 'Fog & Mist',
  category: 'noise',
  tags: ['fog', 'mist', 'atmospheric', 'blur', 'animated', 'ethereal'],
  description: 'Misty fog with large blurred ellipses drifting across the screen',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: {{bg}};\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  width: {{size1}}px;\n  height: {{size1}}px;\n  background: radial-gradient(ellipse, {{color1}}, transparent);\n  top: 20%;\n  left: -10%;\n  filter: blur({{blur}}px);\n  animation: fog-1 {{speed1}}s ease-in-out infinite alternate;\n  opacity: {{opacity}};\n}\n.bg-layer::after {\n  content: '';\n  position: absolute;\n  width: {{size2}}px;\n  height: {{size2}}px;\n  background: radial-gradient(ellipse, {{color2}}, transparent);\n  bottom: 30%;\n  right: -10%;\n  filter: blur({{blur}}px);\n  animation: fog-2 {{speed2}}s ease-in-out infinite alternate-reverse;\n  opacity: {{opacity}};\n}\n@keyframes fog-1 {\n  0% { transform: translateX(0) translateY(0); }\n  100% { transform: translateX(40%) translateY(10%); }\n}\n@keyframes fog-2 {\n  0% { transform: translateX(0) translateY(0); }\n  100% { transform: translateX(-35%) translateY(-15%); }\n}`,
  controls: [
    { type: 'color', key: 'color1', label: 'Mist Color 1' },
    { type: 'color', key: 'color2', label: 'Mist Color 2' },
    { type: 'color', key: 'bg', label: 'Background' },
    { type: 'range', key: 'size1', label: 'Patch 1 Size', min: 200, max: 800, step: 50 },
    { type: 'range', key: 'size2', label: 'Patch 2 Size', min: 200, max: 800, step: 50 },
    { type: 'range', key: 'blur', label: 'Blur', min: 40, max: 120, step: 5 },
    { type: 'range', key: 'speed1', label: 'Speed 1', min: 10, max: 40, step: 2 },
    { type: 'range', key: 'speed2', label: 'Speed 2', min: 10, max: 40, step: 2 },
    { type: 'range', key: 'opacity', label: 'Opacity', min: 0.1, max: 0.6, step: 0.05 },
  ],
  defaults: { color1: '#ffffff', color2: '#d4d4d8', bg: '#1c1917', size1: 600, size2: 500, blur: 80, speed1: 20, speed2: 30, opacity: 0.15 },
};
