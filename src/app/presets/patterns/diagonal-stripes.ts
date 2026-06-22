import { BgPreset } from '../../models/preset.model';

export const diagonalStripes: BgPreset = {
  id: 'diagonal-stripes',
  name: 'Diagonal Stripes',
  category: 'patterns',
  tags: ['stripes', 'diagonal', 'pattern', 'geometric', 'repeating'],
  description: 'Diagonal stripe pattern using repeating-linear-gradient',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: repeating-linear-gradient(\n    {{angle}}deg,\n    {{color1}} 0px,\n    {{color1}} {{stripeWidth}}px,\n    {{color2}} {{stripeWidth}}px,\n    {{color2}} {{gap}}px\n  );\n}`,
  controls: [
    { type: 'color', key: 'color1', label: 'Stripe Color' },
    { type: 'color', key: 'color2', label: 'Background Color' },
    { type: 'range', key: 'angle', label: 'Angle', min: 0, max: 360, step: 15 },
    { type: 'range', key: 'stripeWidth', label: 'Stripe Width', min: 4, max: 40, step: 2 },
    { type: 'range', key: 'gap', label: 'Gap', min: 10, max: 60, step: 2 },
  ],
  defaults: { color1: '#6c5ce7', color2: '#0d0d0d', angle: 45, stripeWidth: 8, gap: 24 },
};
