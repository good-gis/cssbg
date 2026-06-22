import { BgPreset } from '../../models/preset.model';

export const oceanDeep: BgPreset = {
  id: 'ocean-deep',
  name: 'Ocean Deep',
  category: 'waves',
  tags: ['ocean', 'deep', 'underwater', 'waves', 'animated', 'calm'],
  description: 'Deep ocean effect with dark gradient, wave overlays, and subtle light rays',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(180deg, {{topColor}}, {{midColor}}, {{bottomColor}});\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(180deg, transparent 0%, {{rayColor}} 10%, transparent 40%);\n  animation: rays {{raySpeed}}s ease-in-out infinite alternate;\n  opacity: {{rayOpacity}};\n}\n.bg-layer::after {\n  content: '';\n  position: absolute;\n  width: 200%;\n  height: {{waveHeight}}px;\n  background: {{waveColor}};\n  bottom: 15%;\n  left: 0;\n  border-radius: 45%;\n  animation: ocean-wave {{waveSpeed}}s linear infinite;\n  opacity: {{waveOpacity}};\n}\n@keyframes rays {\n  0% { transform: translateX(-5%) skewX(-5deg); }\n  100% { transform: translateX(5%) skewX(5deg); }\n}\n@keyframes ocean-wave {\n  0% { transform: translateX(0); }\n  100% { transform: translateX(-50%); }\n}`,
  controls: [
    { type: 'color', key: 'topColor', label: 'Top Color' },
    { type: 'color', key: 'midColor', label: 'Mid Color' },
    { type: 'color', key: 'bottomColor', label: 'Bottom Color' },
    { type: 'color', key: 'rayColor', label: 'Light Ray Color' },
    { type: 'color', key: 'waveColor', label: 'Wave Color' },
    { type: 'range', key: 'waveHeight', label: 'Wave Height', min: 60, max: 250, step: 10 },
    { type: 'range', key: 'waveSpeed', label: 'Wave Speed', min: 5, max: 30, step: 1 },
    { type: 'range', key: 'waveOpacity', label: 'Wave Opacity', min: 0.05, max: 0.5, step: 0.05 },
    { type: 'range', key: 'raySpeed', label: 'Ray Speed', min: 5, max: 30, step: 1 },
    { type: 'range', key: 'rayOpacity', label: 'Ray Opacity', min: 0.05, max: 0.4, step: 0.05 },
  ],
  defaults: { topColor: '#021526', midColor: '#03346E', bottomColor: '#021526', rayColor: '#87CEEB', waveColor: '#03346E', waveHeight: 160, waveSpeed: 12, waveOpacity: 0.3, raySpeed: 15, rayOpacity: 0.15 },
};
