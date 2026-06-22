import { BgPreset } from '../../models/preset.model';

export const bubblesRise: BgPreset = {
  id: 'bubbles-rise',
  name: 'Bubbles Rise',
  category: 'particles',
  tags: ['bubbles', 'rising', 'translucent', 'underwater', 'animated'],
  description: 'Translucent bubbles rising from the bottom with scale oscillation',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: {{bg}};\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  width: {{size1}}px;\n  height: {{size1}}px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 30% 30%, {{highlight}}, {{bubbleColor}});\n  box-shadow:\n    {{shadow1}},\n    {{shadow2}},\n    {{shadow3}},\n    {{shadow4}},\n    {{shadow5}};\n  animation: bubble-rise {{speed}}s linear infinite;\n}\n@keyframes bubble-rise {\n  0% { transform: translateY(100vh) scale(0.3); opacity: 0; }\n  10% { opacity: {{opacity}}; }\n  50% { transform: translateY(50vh) scale(1); }\n  90% { opacity: {{opacity}}; }\n  100% { transform: translateY(-10vh) scale(0.8); opacity: 0; }\n}`,
  controls: [
    { type: 'color', key: 'bubbleColor', label: 'Bubble Color' },
    { type: 'color', key: 'highlight', label: 'Highlight' },
    { type: 'color', key: 'bg', label: 'Background' },
    { type: 'range', key: 'size1', label: 'Bubble Size', min: 10, max: 60, step: 5 },
    { type: 'range', key: 'speed', label: 'Rise Speed', min: 5, max: 25, step: 1 },
    { type: 'range', key: 'opacity', label: 'Opacity', min: 0.1, max: 0.8, step: 0.05 },
  ],
  defaults: { bubbleColor: '#ffffff', highlight: '#ffffff', bg: '#0a1628', size1: 30, speed: 14, opacity: 0.4 },
};
