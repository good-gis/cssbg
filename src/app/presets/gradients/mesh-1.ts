import { BgPreset } from '../../models/preset.model';

export const mesh1: BgPreset = {
  id: 'mesh-1',
  name: 'Mesh Gradient',
  category: 'gradients',
  tags: ['mesh', 'colorful', 'soft', 'modern'],
  description: 'Smooth mesh gradient with animated color blobs',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background:\n    radial-gradient(at 20% 30%, {{primary}} 0%, transparent 50%),\n    radial-gradient(at 80% 20%, {{secondary}} 0%, transparent 50%),\n    radial-gradient(at 50% 70%, {{accent}} 0%, transparent 50%),\n    radial-gradient(at 90% 80%, {{primary}}40 0%, transparent 40%);\n  animation: mesh-drift {{speed}}s ease-in-out infinite alternate;\n}\n@keyframes mesh-drift {\n  0% {\n    background:\n      radial-gradient(at 20% 30%, {{primary}} 0%, transparent 50%),\n      radial-gradient(at 80% 20%, {{secondary}} 0%, transparent 50%),\n      radial-gradient(at 50% 70%, {{accent}} 0%, transparent 50%),\n      radial-gradient(at 90% 80%, {{primary}}40 0%, transparent 40%);\n  }\n  100% {\n    background:\n      radial-gradient(at 30% 20%, {{primary}} 0%, transparent 50%),\n      radial-gradient(at 70% 50%, {{secondary}} 0%, transparent 50%),\n      radial-gradient(at 30% 80%, {{accent}} 0%, transparent 50%),\n      radial-gradient(at 80% 10%, {{primary}}40 0%, transparent 40%);\n  }\n}`,
  controls: [
    { type: 'color', key: 'primary', label: 'Primary Color' },
    { type: 'color', key: 'secondary', label: 'Secondary Color' },
    { type: 'color', key: 'accent', label: 'Accent Color' },
    { type: 'range', key: 'speed', label: 'Speed', min: 1, max: 20, step: 1 },
  ],
  defaults: {
    primary: '#6c5ce7',
    secondary: '#00cec9',
    accent: '#fd79a8',
    speed: 10,
  },
};
