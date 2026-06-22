import { BgPreset } from '../../models/preset.model';

export const morphingCircles: BgPreset = {
  id: 'morphing-circles',
  name: 'Morphing Circles',
  category: 'geometry',
  tags: ['circles', 'morphing', 'blob', 'organic', 'animated'],
  description: 'Organic blob-like circles that morph using border-radius animation',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: {{bg}};\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  width: {{size1}}px;\n  height: {{size1}}px;\n  background: radial-gradient(circle, {{primary}}, transparent);\n  top: 20%;\n  left: 15%;\n  animation: morph-1 {{speed}}s ease-in-out infinite alternate;\n  opacity: {{opacity}};\n}\n.bg-layer::after {\n  content: '';\n  position: absolute;\n  width: {{size2}}px;\n  height: {{size2}}px;\n  background: radial-gradient(circle, {{secondary}}, transparent);\n  bottom: 15%;\n  right: 20%;\n  animation: morph-2 {{speed}}s ease-in-out infinite alternate-reverse;\n  opacity: {{opacity}};\n}\n@keyframes morph-1 {\n  0% { border-radius: 50%; transform: translate(0, 0) scale(1); }\n  33% { border-radius: 40% 60% 60% 40% / 60% 40% 60% 40%; transform: translate(30px, -20px) scale(1.1); }\n  66% { border-radius: 60% 40% 30% 70% / 50% 60% 40% 50%; transform: translate(-10px, 30px) scale(0.95); }\n  100% { border-radius: 30% 70% 50% 50% / 40% 50% 50% 60%; transform: translate(20px, -10px) scale(1.05); }\n}\n@keyframes morph-2 {\n  0% { border-radius: 50%; transform: translate(0, 0) scale(1); }\n  33% { border-radius: 60% 40% 40% 60% / 40% 60% 40% 60%; transform: translate(-25px, 20px) scale(1.15); }\n  66% { border-radius: 30% 70% 60% 40% / 50% 30% 70% 50%; transform: translate(15px, -25px) scale(0.9); }\n  100% { border-radius: 70% 30% 40% 60% / 60% 50% 50% 40%; transform: translate(-15px, 15px) scale(1.1); }\n}`,
  controls: [
    { type: 'color', key: 'primary', label: 'Blob 1' },
    { type: 'color', key: 'secondary', label: 'Blob 2' },
    { type: 'color', key: 'bg', label: 'Background' },
    { type: 'range', key: 'size1', label: 'Blob 1 Size', min: 100, max: 500, step: 20 },
    { type: 'range', key: 'size2', label: 'Blob 2 Size', min: 100, max: 500, step: 20 },
    { type: 'range', key: 'speed', label: 'Morph Speed', min: 3, max: 20, step: 1 },
    { type: 'range', key: 'opacity', label: 'Opacity', min: 0.1, max: 1, step: 0.05 },
  ],
  defaults: { primary: '#6c5ce7', secondary: '#e84393', bg: '#0d0d0d', size1: 350, size2: 280, speed: 10, opacity: 0.5 },
};
