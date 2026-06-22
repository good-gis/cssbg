import { BgPreset } from '../../models/preset.model';

export const crossHatch: BgPreset = {
  id: 'cross-hatch',
  name: 'Cross Hatch',
  category: 'patterns',
  tags: ['crosshatch', 'hatch', 'pattern', 'grid', 'repeating'],
  description: 'Cross-hatch pattern using two overlapping repeating-linear-gradient layers',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background:\n    repeating-linear-gradient(\n      {{angle}}deg,\n      transparent,\n      transparent {{stripeGap}}px,\n      {{color1}} {{stripeGap}}px,\n      {{color1}} {{stripeGap}}px\n    ),\n    repeating-linear-gradient(\n      -{{angle}}deg,\n      transparent,\n      transparent {{stripeGap}}px,\n      {{color2}} {{stripeGap}}px,\n      {{color2}} {{stripeGap}}px\n    ),\n    {{bg}};\n}`,
  controls: [
    { type: 'color', key: 'color1', label: 'Line Color 1' },
    { type: 'color', key: 'color2', label: 'Line Color 2' },
    { type: 'color', key: 'bg', label: 'Background' },
    { type: 'range', key: 'angle', label: 'Angle', min: 15, max: 75, step: 5 },
    { type: 'range', key: 'stripeGap', label: 'Line Spacing', min: 4, max: 12, step: 1 },
  ],
  defaults: { color1: '#6c5ce7', color2: '#e84393', bg: '#0d0d0d', angle: 45, stripeGap: 6 },
};
