import { BgPreset } from '../../models/preset.model';

export const polkaDots: BgPreset = {
  id: 'polka-dots',
  name: 'Polka Dots',
  category: 'patterns',
  tags: ['dots', 'polka', 'pattern', 'retro', 'repeating'],
  description: 'Repeating polka dot pattern using radial-gradient',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background:\n    radial-gradient(circle at 50% 50%, {{dotColor}} {{dotSize}}px, transparent {{dotSize}}px)\n    {{spacing}}px {{spacing}}px / {{cellSize}}px {{cellSize}}px,\n    {{bg}};\n}`,
  controls: [
    { type: 'color', key: 'dotColor', label: 'Dot Color' },
    { type: 'color', key: 'bg', label: 'Background' },
    { type: 'range', key: 'dotSize', label: 'Dot Size', min: 2, max: 20, step: 1 },
    { type: 'range', key: 'spacing', label: 'Spacing', min: 10, max: 80, step: 5 },
    { type: 'range', key: 'cellSize', label: 'Cell Size', min: 20, max: 100, step: 5 },
  ],
  defaults: { dotColor: '#6c5ce7', bg: '#0d0d0d', dotSize: 6, spacing: 25, cellSize: 50 },
};
