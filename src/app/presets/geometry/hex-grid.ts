import { BgPreset } from '../../models/preset.model';

export const hexGrid: BgPreset = {
  id: 'hex-grid',
  name: 'Hex Grid',
  category: 'geometry',
  tags: ['hexagons', 'grid', 'geometric', 'tech', 'pattern'],
  description: 'Repeating hexagonal grid with glowing pulse animation',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: {{bg}};\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='{{size}}' height='{{size}}' viewBox='0 0 100 100'%3E%3Cpolygon points='50 0, 93 25, 93 75, 50 100, 7 75, 7 25' fill='none' stroke='%23{{stroke}}' stroke-width='{{strokeWidth}}' /%3E%3C/svg%3E");\n  background-size: {{size}}px {{size}}px;\n  opacity: {{opacity}};\n  animation: hex-glow {{speed}}s ease-in-out infinite alternate;\n}\n@keyframes hex-glow {\n  0% { opacity: {{opacity}}; }\n  50% { opacity: {{opacity}}; }\n  100% { opacity: 1; }\n}`,
  controls: [
    { type: 'color', key: 'bg', label: 'Background' },
    { type: 'color', key: 'stroke', label: 'Stroke Color' },
    { type: 'range', key: 'size', label: 'Cell Size', min: 40, max: 200, step: 10 },
    { type: 'range', key: 'strokeWidth', label: 'Stroke Width', min: 1, max: 6, step: 0.5 },
    { type: 'range', key: 'opacity', label: 'Opacity', min: 0.1, max: 1, step: 0.05 },
    { type: 'range', key: 'speed', label: 'Pulse Speed', min: 2, max: 15, step: 1 },
  ],
  defaults: { bg: '#0a0a1a', stroke: '6c5ce7', size: 80, strokeWidth: 2, opacity: 0.3, speed: 6 },
};
