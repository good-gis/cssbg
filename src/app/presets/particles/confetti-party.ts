import { BgPreset } from '../../models/preset.model';

export const confettiParty: BgPreset = {
  id: 'confetti-party',
  name: 'Confetti Party',
  category: 'particles',
  tags: ['confetti', 'party', 'colorful', 'celebration', 'falling'],
  description: 'Colorful confetti pieces falling and rotating',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: {{bg}};\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  width: {{confettiW}}px;\n  height: {{confettiH}}px;\n  background: {{color1}};\n  box-shadow:\n    {{shadow1}},\n    {{shadow2}},\n    {{shadow3}},\n    {{shadow4}},\n    {{shadow5}};\n  animation: confetti-fall {{speed}}s linear infinite;\n}\n@keyframes confetti-fall {\n  0% { transform: translateY(-5vh) rotate(0deg); opacity: 0; }\n  10% { opacity: 1; }\n  90% { opacity: 1; }\n  100% { transform: translateY(105vh) rotate({{rotation}}deg); opacity: 0; }\n}`,
  controls: [
    { type: 'color', key: 'color1', label: 'Confetti Color 1' },
    { type: 'color', key: 'bg', label: 'Background' },
    { type: 'range', key: 'confettiW', label: 'Confetti Width', min: 4, max: 16, step: 2 },
    { type: 'range', key: 'confettiH', label: 'Confetti Height', min: 8, max: 30, step: 2 },
    { type: 'range', key: 'speed', label: 'Fall Speed', min: 4, max: 20, step: 1 },
    { type: 'range', key: 'rotation', label: 'Rotation', min: 180, max: 720, step: 30 },
  ],
  defaults: { color1: '#fd79a8', bg: '#0d0d1a', confettiW: 8, confettiH: 14, speed: 10, rotation: 360 },
};
