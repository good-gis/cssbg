import { BgPreset } from '../../models/preset.model';

export const auroraBorealis: BgPreset = {
  id: 'aurora-borealis',
  name: 'Aurora Borealis',
  category: 'noise',
  tags: ['aurora', 'northern-lights', 'gradient', 'animated', 'ethereal'],
  description: 'Northern lights with multiple gradient bands swaying on a dark sky',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: {{bg}};\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  width: 200%;\n  height: {{bandHeight}}px;\n  background: linear-gradient(90deg, transparent, {{color1}}, {{color2}}, transparent);\n  top: 15%;\n  left: -50%;\n  filter: blur({{blur}}px);\n  animation: aurora-1 {{speed}}s ease-in-out infinite alternate;\n  opacity: {{opacity}};\n  transform: skewX(-10deg);\n}\n.bg-layer::after {\n  content: '';\n  position: absolute;\n  width: 200%;\n  height: {{bandHeight2}}px;\n  background: linear-gradient(90deg, transparent, {{color3}}, {{color1}}, transparent);\n  top: 40%;\n  left: -30%;\n  filter: blur({{blur}}px);\n  animation: aurora-2 {{speed2}}s ease-in-out infinite alternate-reverse;\n  opacity: {{opacity}};\n  transform: skewX(15deg);\n}\n@keyframes aurora-1 {\n  0% { transform: skewX(-10deg) translateX(0); }\n  100% { transform: skewX(-5deg) translateX(30%); }\n}\n@keyframes aurora-2 {\n  0% { transform: skewX(15deg) translateX(0); }\n  100% { transform: skewX(10deg) translateX(-25%); }\n}`,
  controls: [
    { type: 'color', key: 'color1', label: 'Color 1' },
    { type: 'color', key: 'color2', label: 'Color 2' },
    { type: 'color', key: 'color3', label: 'Color 3' },
    { type: 'color', key: 'bg', label: 'Sky Color' },
    { type: 'range', key: 'bandHeight', label: 'Band 1 Height', min: 80, max: 400, step: 10 },
    { type: 'range', key: 'bandHeight2', label: 'Band 2 Height', min: 80, max: 400, step: 10 },
    { type: 'range', key: 'blur', label: 'Blur', min: 20, max: 80, step: 5 },
    { type: 'range', key: 'speed', label: 'Speed 1', min: 5, max: 25, step: 1 },
    { type: 'range', key: 'speed2', label: 'Speed 2', min: 5, max: 25, step: 1 },
    { type: 'range', key: 'opacity', label: 'Opacity', min: 0.2, max: 1, step: 0.05 },
  ],
  defaults: { color1: '#00ff88', color2: '#a855f7', color3: '#3b82f6', bg: '#020617', bandHeight: 200, bandHeight2: 160, blur: 40, speed: 12, speed2: 18, opacity: 0.6 },
};
