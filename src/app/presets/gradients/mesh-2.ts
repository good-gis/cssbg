import { BgPreset } from '../../models/preset.model';

export const mesh2: BgPreset = {
  id: 'mesh-2',
  name: 'Aurora Mesh',
  category: 'gradients',
  tags: ['aurora', 'night', 'cool', 'glow'],
  description: 'Northern-lights inspired mesh with cool tones',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background:\n    radial-gradient(ellipse at 30% 20%, {{primary}} 0%, transparent 60%),\n    radial-gradient(ellipse at 70% 60%, {{secondary}} 0%, transparent 60%),\n    radial-gradient(ellipse at 40% 80%, {{accent}} 0%, transparent 60%),\n    radial-gradient(ellipse at 80% 10%, {{primary}}80 0%, transparent 40%);\n  animation: aurora-mesh {{speed}}s ease-in-out infinite alternate;\n}\n@keyframes aurora-mesh {\n  0% {\n    background:\n      radial-gradient(ellipse at 30% 20%, {{primary}} 0%, transparent 60%),\n      radial-gradient(ellipse at 70% 60%, {{secondary}} 0%, transparent 60%),\n      radial-gradient(ellipse at 40% 80%, {{accent}} 0%, transparent 60%),\n      radial-gradient(ellipse at 80% 10%, {{primary}}80 0%, transparent 40%);\n    filter: hue-rotate(0deg);\n  }\n  100% {\n    background:\n      radial-gradient(ellipse at 50% 40%, {{primary}} 0%, transparent 60%),\n      radial-gradient(ellipse at 20% 80%, {{secondary}} 0%, transparent 60%),\n      radial-gradient(ellipse at 80% 40%, {{accent}} 0%, transparent 60%),\n      radial-gradient(ellipse at 40% 60%, {{primary}}80 0%, transparent 40%);\n    filter: hue-rotate(30deg);\n  }\n}`,
  controls: [
    { type: 'color', key: 'primary', label: 'Primary Color' },
    { type: 'color', key: 'secondary', label: 'Secondary Color' },
    { type: 'color', key: 'accent', label: 'Accent Color' },
    { type: 'range', key: 'speed', label: 'Speed', min: 2, max: 25, step: 1 },
  ],
  defaults: {
    primary: '#0c1445',
    secondary: '#2d1b69',
    accent: '#00b894',
    speed: 12,
  },
};
