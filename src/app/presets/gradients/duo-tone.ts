import { BgPreset } from '../../models/preset.model';

export const duoTone: BgPreset = {
  id: 'duo-tone',
  name: 'Duo Tone',
  category: 'gradients',
  tags: ['minimal', 'two-color', 'clean', 'elegant'],
  description: 'Clean two-color gradient, simple and elegant',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(\n    {{angle}}deg,\n    {{primary}} 0%,\n    {{primary}} {{split}}%,\n    {{secondary}} {{split}}%,\n    {{secondary}} 100%\n  );\n}`,
  controls: [
    { type: 'color', key: 'primary', label: 'Top Color' },
    { type: 'color', key: 'secondary', label: 'Bottom Color' },
    { type: 'range', key: 'angle', label: 'Angle', min: 0, max: 360, step: 15 },
    { type: 'range', key: 'split', label: 'Split Point', min: 10, max: 90, step: 5 },
  ],
  defaults: {
    primary: '#0f0c29',
    secondary: '#302b63',
    angle: 180,
    split: 60,
  },
};
