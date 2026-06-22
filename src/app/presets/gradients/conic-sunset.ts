import { BgPreset } from '../../models/preset.model';

export const conicSunset: BgPreset = {
  id: 'conic-sunset',
  name: 'Conic Sunset',
  category: 'gradients',
  tags: ['conic', 'sunset', 'warm', 'spin'],
  description: 'Rotating conic gradient with warm sunset tones',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: conic-gradient(\n    from {{angle}}deg at {{positionX}}% {{positionY}}%,\n    {{primary}},\n    {{secondary}},\n    {{accent}},\n    {{primary}}\n  );\n}`,
  controls: [
    { type: 'color', key: 'primary', label: 'Color 1' },
    { type: 'color', key: 'secondary', label: 'Color 2' },
    { type: 'color', key: 'accent', label: 'Color 3' },
    { type: 'range', key: 'angle', label: 'Rotation', min: 0, max: 360, step: 1 },
    { type: 'range', key: 'positionX', label: 'Center X', min: 0, max: 100, step: 5 },
    { type: 'range', key: 'positionY', label: 'Center Y', min: 0, max: 100, step: 5 },
  ],
  defaults: {
    primary: '#ff9a9e',
    secondary: '#fad0c4',
    accent: '#fbc2eb',
    angle: 0,
    positionX: 50,
    positionY: 50,
  },
};
