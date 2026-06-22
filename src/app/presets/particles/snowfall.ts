import { BgPreset } from '../../models/preset.model';

export const snowfall: BgPreset = {
  id: 'snowfall',
  name: 'Snowfall',
  category: 'particles',
  tags: ['snow', 'winter', 'falling', 'animated', 'calm'],
  description: 'Gentle snowflakes falling with drifting motion',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: {{bg}};\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  width: {{flakeSize}}px;\n  height: {{flakeSize}}px;\n  border-radius: 50%;\n  background: {{flakeColor}};\n  box-shadow:\n    {{shadow1}},\n    {{shadow2}},\n    {{shadow3}},\n    {{shadow4}},\n    {{shadow5}},\n    {{shadow6}};\n  animation: snow-fall {{speed}}s linear infinite;\n}\n@keyframes snow-fall {\n  0% { transform: translateY(-10vh) translateX(0); opacity: 0; }\n  10% { opacity: {{opacity}}; }\n  90% { opacity: {{opacity}}; }\n  100% { transform: translateY(110vh) translateX({{drift}}px); opacity: 0; }\n}`,
  controls: [
    { type: 'color', key: 'flakeColor', label: 'Flake Color' },
    { type: 'color', key: 'bg', label: 'Background' },
    { type: 'range', key: 'flakeSize', label: 'Flake Size', min: 2, max: 10, step: 1 },
    { type: 'range', key: 'speed', label: 'Fall Speed', min: 5, max: 30, step: 1 },
    { type: 'range', key: 'opacity', label: 'Opacity', min: 0.2, max: 1, step: 0.05 },
    { type: 'range', key: 'drift', label: 'Drift Amount', min: -100, max: 100, step: 10 },
  ],
  defaults: { flakeColor: '#ffffff', bg: '#1a1a2e', flakeSize: 4, speed: 15, opacity: 0.8, drift: 50 },
};
